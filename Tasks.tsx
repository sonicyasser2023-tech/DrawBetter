
import React, { useState, useEffect } from 'react';
import { getDailyTasks } from '../services/geminiService';
import { ListChecks, CheckCircle2, Circle, Loader2, Sparkles } from 'lucide-react';

interface TasksProps {
  onComplete: () => void;
}

const Tasks: React.FC<TasksProps> = ({ onComplete }) => {
  const [tasks, setTasks] = useState<{title: string, completed: boolean}[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      const stored = localStorage.getItem('drawBetterTasks');
      if (stored) {
        setTasks(JSON.parse(stored));
        setLoading(false);
      } else {
        try {
          const list = await getDailyTasks();
          const taskObj = list.map(t => ({ title: t, completed: false }));
          setTasks(taskObj);
          localStorage.setItem('drawBetterTasks', JSON.stringify(taskObj));
        } catch (e) {
          console.error(e);
        }
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  const toggleTask = (index: number) => {
    const newTasks = [...tasks];
    const justCompleted = !newTasks[index].completed;
    newTasks[index].completed = justCompleted;
    setTasks(newTasks);
    localStorage.setItem('drawBetterTasks', JSON.stringify(newTasks));
    if (justCompleted) onComplete();
  };

  return (
    <div className="p-5 space-y-6">
      <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-6 rounded-3xl text-white shadow-lg relative overflow-hidden">
        <Sparkles className="absolute right-[-10px] bottom-[-10px] w-20 h-20 opacity-20" />
        <h2 className="text-2xl font-black mb-1">مهماتك اليومية</h2>
        <p className="text-emerald-50 text-xs opacity-90">أكمل المهام لزيادة نقاط خبرتك (XP) وتطوير مستواك.</p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400">
          <Loader2 className="animate-spin mb-2" size={32} />
          <p className="text-sm">جاري جلب تحديات جديدة...</p>
        </div>
      ) : (
        <div className="space-y-3">
          {tasks.map((task, i) => (
            <button
              key={i}
              onClick={() => toggleTask(i)}
              className={`w-full flex items-center p-4 rounded-2xl border transition-all text-right ${
                task.completed ? 'bg-emerald-50 border-emerald-100' : 'bg-white border-gray-100 hover:border-indigo-200'
              }`}
            >
              <div className={`shrink-0 ml-4 ${task.completed ? 'text-emerald-500' : 'text-gray-300'}`}>
                {task.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
              </div>
              <div className="flex-1">
                <h4 className={`text-sm font-bold ${task.completed ? 'text-emerald-700 line-through opacity-70' : 'text-gray-800'}`}>
                  {task.title}
                </h4>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-[10px] font-black text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-full">
                    +50 XP
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      <div className="bg-amber-50 rounded-2xl p-4 border border-amber-100">
        <p className="text-[11px] text-amber-700 text-center leading-relaxed">
          * يتم تجديد المهام كل 24 ساعة. الاستمرارية هي مفتاح الإبداع!
        </p>
      </div>
    </div>
  );
};

export default Tasks;
