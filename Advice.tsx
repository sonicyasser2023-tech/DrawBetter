
import React, { useState } from 'react';
import { analyzeDrawing } from '../services/geminiService';
import { DrawingFeedback } from '../types';
import { Upload, AlertCircle, CheckCircle2, Loader2, Lightbulb, MessageSquare } from 'lucide-react';

interface AdviceProps {
  onComplete: () => void;
}

const Advice: React.FC<AdviceProps> = ({ onComplete }) => {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<DrawingFeedback | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setLoading(true);
    const base64Data = image.split(',')[1];
    const result = await analyzeDrawing(base64Data, 'advice');
    setFeedback(result);
    setLoading(false);
    onComplete();
  };

  return (
    <div className="p-5 space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-black text-gray-800">الأخطاء والنصائح</h2>
        <p className="text-gray-500 text-sm">دعنا نساعدك في معرفة ما يجب تحسينه في فنك</p>
      </div>

      {!feedback ? (
        <>
          <div className="relative aspect-video w-full bg-indigo-50/50 rounded-3xl border-2 border-dashed border-indigo-200 flex flex-col items-center justify-center overflow-hidden">
            {image ? (
              <img src={image} className="w-full h-full object-contain" alt="Preview" />
            ) : (
              <div className="text-center p-8">
                <Upload className="mx-auto text-indigo-400 mb-2" size={32} />
                <p className="text-xs font-bold text-indigo-400">ارفع رسمة لتحليلها فنيًا</p>
                <input type="file" accept="image/*" onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer" />
              </div>
            )}
          </div>
          {image && (
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full py-4 bg-rose-600 text-white rounded-2xl font-black shadow-lg shadow-rose-100 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Lightbulb size={20} />}
              {loading ? 'جاري التحليل الفني...' : 'كشف الأخطاء'}
            </button>
          )}
        </>
      ) : (
        <div className="animate-in fade-in zoom-in duration-500 space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <h3 className="flex items-center gap-2 text-rose-600 font-black mb-4">
              <AlertCircle size={20} />
              أخطاء تحتاج للانتباه
            </h3>
            <ul className="space-y-3">
              {feedback.errors?.map((err, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-gray-700 bg-rose-50/30 p-3 rounded-xl">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0 mt-2" />
                  {err}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <h3 className="flex items-center gap-2 text-emerald-600 font-black mb-4">
              <CheckCircle2 size={20} />
              نصائح للتطوير
            </h3>
            <ul className="space-y-3">
              {feedback.advice?.map((adv, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-gray-700 bg-emerald-50/30 p-3 rounded-xl">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-2" />
                  {adv}
                </li>
              ))}
            </ul>
          </div>

          <button
            onClick={() => { setFeedback(null); setImage(null); }}
            className="w-full py-3 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg"
          >
            تحليل رسمة أخرى
          </button>
        </div>
      )}
    </div>
  );
};

export default Advice;
