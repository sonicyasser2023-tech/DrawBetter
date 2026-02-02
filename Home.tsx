
import React from 'react';
import { View, User } from '../types';
import { Star, AlertTriangle, Search, CheckCircle, ChevronLeft, Sparkles, TrendingUp } from 'lucide-react';

interface HomeProps {
  setView: (view: View) => void;
  user: User | null;
}

const Home: React.FC<HomeProps> = ({ setView, user }) => {
  const features = [
    { 
      id: View.RATE, 
      title: 'تقييم الرسم', 
      desc: 'احصل على نقاط وتعليق سريع لرسمتك', 
      icon: Star, 
      color: 'bg-amber-100 text-amber-600',
      badge: 'جديد'
    },
    { 
      id: View.ADVICE, 
      title: 'الأخطاء والنصائح', 
      desc: 'تحليل دقيق للأخطاء الفنية وكيفية تصحيحها', 
      icon: AlertTriangle, 
      color: 'bg-rose-100 text-rose-600' 
    },
    { 
      id: View.DETECTOR, 
      title: 'كشف الذكاء الاصطناعي', 
      desc: 'هل الرسمة من صنع إنسان أم ذكاء اصطناعي؟', 
      icon: Search, 
      color: 'bg-indigo-100 text-indigo-600' 
    },
    { 
      id: View.TASKS, 
      title: 'مهمات التطوير', 
      desc: 'تحديات يومية لتطوير مستواك الفني', 
      icon: CheckCircle, 
      color: 'bg-emerald-100 text-emerald-600' 
    }
  ];

  return (
    <div className="p-5 space-y-6">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
        <Sparkles className="absolute -top-4 -left-4 w-24 h-24 text-white/10 rotate-12" />
        <div className="relative z-10">
          <h2 className="text-2xl font-black mb-2">مرحباً بك في عالم الفن</h2>
          <p className="text-indigo-100 text-sm leading-relaxed mb-6">
            طور مهاراتك في الرسم بمساعدة الذكاء الاصطناعي ومجتمع الرسامين المبدعين.
          </p>
          {!user ? (
            <button className="px-6 py-2 bg-white text-indigo-600 rounded-full text-sm font-bold shadow-sm">
              سجل الآن للبدء
            </button>
          ) : (
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="flex justify-between text-xs mb-1">
                  <span>المستوى {user.level}</span>
                  <span>{user.xp % 100}/100 XP</span>
                </div>
                <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-white transition-all duration-500" 
                    style={{ width: `${user.xp % 100}%` }}
                  />
                </div>
              </div>
              <div className="bg-white/10 p-2 rounded-xl">
                <TrendingUp size={20} />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Main Features Grid */}
      <div className="grid grid-cols-1 gap-4">
        <h3 className="text-lg font-black text-gray-800 px-1">ابدأ التدريب اليوم</h3>
        {features.map((f) => (
          <button
            key={f.id}
            onClick={() => setView(f.id)}
            className="group flex items-center p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all text-right"
          >
            <div className={`w-14 h-14 rounded-2xl ${f.color} flex items-center justify-center shrink-0`}>
              <f.icon size={28} />
            </div>
            <div className="mr-4 flex-1">
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-gray-800">{f.title}</h4>
                {f.badge && (
                  <span className="bg-amber-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                    {f.badge}
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-500 mt-0.5">{f.desc}</p>
            </div>
            <ChevronLeft className="text-gray-300 group-hover:text-indigo-500 group-hover:translate-x--1 transition-all" size={20} />
          </button>
        ))}
      </div>

      {/* Community Section Preview */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-black text-gray-800">أوائل الرسامين</h3>
          <button onClick={() => setView(View.LEADERBOARD)} className="text-xs text-indigo-600 font-bold">عرض الكل</button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex flex-col items-center shrink-0">
              <div className="w-12 h-12 rounded-full border-2 border-indigo-100 p-0.5 mb-1">
                <img src={`https://picsum.photos/seed/${i}/100`} className="w-full h-full rounded-full object-cover" />
              </div>
              <span className="text-[10px] font-medium text-gray-600">فنان {i}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
