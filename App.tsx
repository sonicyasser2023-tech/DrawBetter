
import React, { useState, useEffect } from 'react';
import { View, User, Task } from './types';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import RateDrawing from './pages/RateDrawing';
import Advice from './pages/Advice';
import AiDetector from './pages/AiDetector';
import Tasks from './pages/Tasks';
import Leaderboard from './pages/Leaderboard';
import Profile from './pages/Profile';
import Auth from './components/Auth';
import { Star, Layout, PenTool, Search, Trophy, User as UserIcon, ListChecks } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.HOME);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Initialize a mock user if none exists
  useEffect(() => {
    const savedUser = localStorage.getItem('drawBetterUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const handleUpdateXP = (amount: number) => {
    if (!currentUser) return;
    const newXp = currentUser.xp + amount;
    const newLevel = Math.floor(newXp / 100) + 1;
    const updatedUser = { ...currentUser, xp: newXp, level: newLevel };
    setCurrentUser(updatedUser);
    localStorage.setItem('drawBetterUser', JSON.stringify(updatedUser));
  };

  const renderView = () => {
    if (!currentUser && currentView !== View.HOME) {
      return (
        <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-white/50 backdrop-blur">
          <UserIcon className="w-16 h-16 text-indigo-500 mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">يرجى تسجيل الدخول أولاً</h2>
          <p className="text-gray-600 mb-6">يجب أن تكون مسجلاً لتتمكن من استخدام ميزات التطبيق وتطوير مستواك.</p>
          <button 
            onClick={() => setIsAuthOpen(true)}
            className="px-8 py-3 bg-indigo-600 text-white rounded-full font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition"
          >
            تسجيل الدخول / إنشاء حساب
          </button>
        </div>
      );
    }

    switch (currentView) {
      case View.HOME: return <Home setView={setCurrentView} user={currentUser} />;
      case View.RATE: return <RateDrawing onComplete={() => handleUpdateXP(20)} />;
      case View.ADVICE: return <Advice onComplete={() => handleUpdateXP(30)} />;
      case View.DETECTOR: return <AiDetector onComplete={() => handleUpdateXP(10)} />;
      case View.TASKS: return <Tasks onComplete={() => handleUpdateXP(50)} />;
      case View.LEADERBOARD: return <Leaderboard />;
      case View.PROFILE: return <Profile user={currentUser!} onUpdate={setCurrentUser} />;
      default: return <Home setView={setCurrentView} user={currentUser} />;
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-slate-50 relative pb-20 overflow-x-hidden shadow-2xl">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur shadow-sm p-4 flex items-center justify-between border-b border-indigo-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-md">
            <PenTool className="text-white w-5 h-5" />
          </div>
          <h1 className="text-xl font-extrabold text-indigo-900 tracking-tight">DrawBetter</h1>
        </div>
        {currentUser && (
          <div className="flex items-center gap-2 bg-indigo-50 px-3 py-1 rounded-full">
            <span className="text-xs font-bold text-indigo-600">Lvl {currentUser.level}</span>
            <div className="w-8 h-8 rounded-full bg-indigo-200 overflow-hidden border border-white">
              <img src={currentUser.avatar} alt="Avatar" className="w-full h-full object-cover" />
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="min-h-[calc(100vh-140px)]">
        {renderView()}
      </main>

      {/* Bottom Navigation */}
      <Navigation currentView={currentView} setCurrentView={setCurrentView} />

      {/* Auth Modal */}
      {isAuthOpen && (
        <Auth 
          onClose={() => setIsAuthOpen(false)} 
          onLogin={(user) => {
            setCurrentUser(user);
            localStorage.setItem('drawBetterUser', JSON.stringify(user));
            setIsAuthOpen(false);
          }} 
        />
      )}
    </div>
  );
};

export default App;
