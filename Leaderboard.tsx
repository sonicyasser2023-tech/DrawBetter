
import React from 'react';
import { Trophy, Crown, ArrowUp, Medal } from 'lucide-react';

const Leaderboard: React.FC = () => {
  const topUsers = [
    { name: 'محمد الفايد', level: 42, avatar: 'https://picsum.photos/seed/11/100', xp: 4250 },
    { name: 'سارة أحمد', level: 38, avatar: 'https://picsum.photos/seed/22/100', xp: 3820 },
    { name: 'ياسين كمال', level: 35, avatar: 'https://picsum.photos/seed/33/100', xp: 3500 },
    { name: 'ليلى منير', level: 31, avatar: 'https://picsum.photos/seed/44/100', xp: 3100 },
    { name: 'خالد جاسم', level: 29, avatar: 'https://picsum.photos/seed/55/100', xp: 2940 },
    { name: 'ريم العبدلي', level: 25, avatar: 'https://picsum.photos/seed/66/100', xp: 2520 },
  ];

  return (
    <div className="p-5 space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-black text-gray-800">قائمة المتصدرين</h2>
        <p className="text-gray-500 text-sm">أفضل الرسامين لهذا الأسبوع</p>
      </div>

      {/* Top 3 Podiums */}
      <div className="flex items-end justify-center gap-2 pt-10 pb-4">
        {/* 2nd Place */}
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-full border-4 border-slate-300 relative mb-2">
            <img src={topUsers[1].avatar} className="w-full h-full rounded-full object-cover" />
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-slate-300 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">2</div>
          </div>
          <span className="text-[10px] font-bold text-gray-600 mb-1">{topUsers[1].name.split(' ')[0]}</span>
          <div className="w-20 h-16 bg-slate-200 rounded-t-xl flex items-center justify-center">
            <span className="text-xs font-black text-slate-500">Lvl {topUsers[1].level}</span>
          </div>
        </div>

        {/* 1st Place */}
        <div className="flex flex-col items-center">
          <Crown className="text-amber-400 mb-1 animate-bounce" />
          <div className="w-20 h-20 rounded-full border-4 border-amber-400 relative mb-2">
            <img src={topUsers[0].avatar} className="w-full h-full rounded-full object-cover" />
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-amber-400 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shadow-lg">1</div>
          </div>
          <span className="text-[12px] font-black text-gray-800 mb-1">{topUsers[0].name.split(' ')[0]}</span>
          <div className="w-24 h-24 bg-amber-100 rounded-t-2xl flex items-center justify-center border-t border-amber-200">
            <span className="text-sm font-black text-amber-600">Lvl {topUsers[0].level}</span>
          </div>
        </div>

        {/* 3rd Place */}
        <div className="flex flex-col items-center">
          <div className="w-14 h-14 rounded-full border-4 border-orange-300 relative mb-2">
            <img src={topUsers[2].avatar} className="w-full h-full rounded-full object-cover" />
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-orange-300 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">3</div>
          </div>
          <span className="text-[10px] font-bold text-gray-600 mb-1">{topUsers[2].name.split(' ')[0]}</span>
          <div className="w-20 h-12 bg-orange-100 rounded-t-xl flex items-center justify-center">
            <span className="text-xs font-black text-orange-500">Lvl {topUsers[2].level}</span>
          </div>
        </div>
      </div>

      {/* List */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 divide-y divide-gray-50 overflow-hidden">
        {topUsers.slice(3).map((u, i) => (
          <div key={i} className="flex items-center p-4 gap-4">
            <span className="w-6 text-center font-bold text-gray-400">{i + 4}</span>
            <div className="w-10 h-10 rounded-full overflow-hidden shrink-0">
              <img src={u.avatar} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-gray-800">{u.name}</h4>
              <p className="text-[10px] text-gray-400">{u.xp} نقطة خبرة</p>
            </div>
            <div className="bg-indigo-50 px-3 py-1 rounded-full">
              <span className="text-xs font-black text-indigo-600">Lvl {u.level}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Leaderboard;
