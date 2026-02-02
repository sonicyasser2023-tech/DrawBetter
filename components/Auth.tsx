
import React, { useState } from 'react';
import { User } from '../types';
import { X, Mail, Lock, User as UserIcon } from 'lucide-react';

interface AuthProps {
  onClose: () => void;
  onLogin: (user: User) => void;
}

const Auth: React.FC<AuthProps> = ({ onClose, onLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: name || 'فنان مبدع',
      avatar: `https://picsum.photos/seed/${Math.random()}/200`,
      level: 1,
      xp: 0,
      bio: 'أنا هنا لأطور مهاراتي في الرسم!',
      links: []
    };
    onLogin(newUser);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="p-6 relative">
          <button onClick={onClose} className="absolute left-4 top-4 text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
          
          <div className="flex flex-col items-center mb-8">
            <div className="w-20 h-20 bg-indigo-100 rounded-3xl flex items-center justify-center mb-4">
              <UserIcon className="w-10 h-10 text-indigo-600" />
            </div>
            <h2 className="text-2xl font-black text-gray-800">انضم إلى مجتمع الرسامين</h2>
            <p className="text-gray-500 text-sm">ابدأ رحلتك نحو الاحتراف الآن</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <UserIcon className="absolute right-3 top-3.5 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="الاسم الكامل"
                className="w-full pr-10 pl-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="relative">
              <Mail className="absolute right-3 top-3.5 text-gray-400 w-5 h-5" />
              <input
                type="email"
                placeholder="البريد الإلكتروني"
                className="w-full pr-10 pl-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="relative">
              <Lock className="absolute right-3 top-3.5 text-gray-400 w-5 h-5" />
              <input
                type="password"
                placeholder="كلمة المرور"
                className="w-full pr-10 pl-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg shadow-lg shadow-indigo-200 hover:bg-indigo-700 active:scale-95 transition"
            >
              ابدأ الآن
            </button>
          </form>
          
          <p className="mt-6 text-center text-xs text-gray-400 px-8">
            بتسجيلك أنت توافق على شروط الاستخدام وسياسة الخصوصية الخاصة بنا.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
