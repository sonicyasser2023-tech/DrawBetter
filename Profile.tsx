
import React, { useState } from 'react';
import { User } from '../types';
import { Camera, ExternalLink, Edit3, Settings, LogOut, Github, Instagram, Twitter } from 'lucide-react';

interface ProfileProps {
  user: User;
  onUpdate: (user: User) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(user.name);
  const [editedBio, setEditedBio] = useState(user.bio);

  const handleSave = () => {
    onUpdate({ ...user, name: editedName, bio: editedBio });
    setIsEditing(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('drawBetterUser');
    window.location.reload();
  };

  return (
    <div className="p-5 space-y-6">
      {/* Profile Header */}
      <div className="flex flex-col items-center py-6">
        <div className="relative mb-4 group">
          <div className="w-28 h-28 rounded-[2rem] border-4 border-white shadow-xl overflow-hidden group-hover:scale-105 transition-transform duration-300">
            <img src={user.avatar} className="w-full h-full object-cover" />
          </div>
          <button className="absolute bottom-0 right-0 bg-indigo-600 text-white p-2 rounded-xl shadow-lg border-2 border-white translate-x-2 translate-y-2">
            <Camera size={18} />
          </button>
        </div>
        
        {isEditing ? (
          <div className="w-full space-y-3 px-4">
            <input 
              value={editedName} 
              onChange={(e) => setEditedName(e.target.value)}
              className="w-full text-center text-xl font-black bg-white border border-indigo-100 rounded-xl py-2 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <textarea 
              value={editedBio} 
              onChange={(e) => setEditedBio(e.target.value)}
              className="w-full text-center text-sm text-gray-600 bg-white border border-indigo-100 rounded-xl py-2 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 h-20"
            />
            <div className="flex gap-2">
              <button onClick={handleSave} className="flex-1 py-2 bg-indigo-600 text-white rounded-xl font-bold">حفظ التعديلات</button>
              <button onClick={() => setIsEditing(false)} className="flex-1 py-2 bg-gray-100 text-gray-500 rounded-xl font-bold">إلغاء</button>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <h2 className="text-2xl font-black text-gray-800 mb-1">{user.name}</h2>
            <p className="text-sm text-gray-500 px-8 leading-relaxed mb-4">{user.bio}</p>
            <button 
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-1 mx-auto text-xs font-bold text-indigo-600 bg-indigo-50 px-4 py-2 rounded-full border border-indigo-100"
            >
              <Edit3 size={14} />
              تعديل الملف الشخصي
            </button>
          </div>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-3xl p-4 border border-gray-100 shadow-sm text-center">
          <span className="text-[10px] font-bold text-gray-400 block mb-1">المستوى الحالي</span>
          <span className="text-2xl font-black text-indigo-600">{user.level}</span>
        </div>
        <div className="bg-white rounded-3xl p-4 border border-gray-100 shadow-sm text-center">
          <span className="text-[10px] font-bold text-gray-400 block mb-1">نقاط الخبرة (XP)</span>
          <span className="text-2xl font-black text-emerald-600">{user.xp}</span>
        </div>
      </div>

      {/* Social Links */}
      <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
        <h3 className="font-black text-gray-800 mb-2">روابطي</h3>
        <div className="flex gap-4">
          <button className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
            <Instagram size={24} />
          </button>
          <button className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
            <Twitter size={24} />
          </button>
          <button className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
            <Github size={24} />
          </button>
          <button className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600">
            <ExternalLink size={20} />
          </button>
        </div>
      </div>

      {/* Settings List */}
      <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm divide-y divide-gray-50">
        <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
          <div className="flex items-center gap-3">
            <Settings className="text-gray-400" size={20} />
            <span className="text-sm font-bold text-gray-700">إعدادات التطبيق</span>
          </div>
          <ExternalLink className="text-gray-300" size={16} />
        </button>
        <button 
          onClick={handleLogout}
          className="w-full flex items-center justify-between p-4 hover:bg-rose-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <LogOut className="text-rose-400" size={20} />
            <span className="text-sm font-bold text-rose-600">تسجيل الخروج</span>
          </div>
        </button>
      </div>
    </div>
  );
};

export default Profile;
