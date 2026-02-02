
import React from 'react';
import { View } from '../types';
import { Home, Star, ListChecks, Trophy, User } from 'lucide-react';

interface NavigationProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setCurrentView }) => {
  const navItems = [
    { id: View.HOME, icon: Home, label: 'الرئيسية' },
    { id: View.RATE, icon: Star, label: 'تقييم' },
    { id: View.TASKS, icon: ListChecks, label: 'مهمات' },
    { id: View.LEADERBOARD, icon: Trophy, label: 'المستويات' },
    { id: View.PROFILE, icon: User, label: 'حسابي' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-100 flex justify-around items-center py-2 px-4 shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)] z-50">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentView === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className={`flex flex-col items-center gap-1 transition-all ${
              isActive ? 'text-indigo-600 scale-110' : 'text-gray-400 hover:text-indigo-400'
            }`}
          >
            <div className={`p-1 rounded-lg ${isActive ? 'bg-indigo-50' : ''}`}>
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className="text-[10px] font-bold">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default Navigation;
