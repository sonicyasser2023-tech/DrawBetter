
import React, { useState } from 'react';
import { analyzeDrawing } from '../services/geminiService';
import { DrawingFeedback } from '../types';
import { Upload, Star, Loader2, Sparkles, Image as ImageIcon } from 'lucide-react';

interface RateDrawingProps {
  onComplete: () => void;
}

const RateDrawing: React.FC<RateDrawingProps> = ({ onComplete }) => {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<DrawingFeedback | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setImage(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRate = async () => {
    if (!image) return;
    setLoading(true);
    const base64Data = image.split(',')[1];
    const result = await analyzeDrawing(base64Data, 'rate');
    setFeedback(result);
    setLoading(false);
    onComplete();
  };

  return (
    <div className="p-5 space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-black text-gray-800">تقييم الرسمة</h2>
        <p className="text-gray-500 text-sm">ارفع رسمتك ودع الذكاء الاصطناعي يقيمها لك</p>
      </div>

      <div className="relative aspect-square w-full bg-white rounded-3xl border-2 border-dashed border-indigo-200 flex flex-col items-center justify-center overflow-hidden shadow-inner group">
        {image ? (
          <>
            <img src={image} className="w-full h-full object-contain" alt="Preview" />
            {!feedback && !loading && (
              <button 
                onClick={() => setImage(null)}
                className="absolute top-4 left-4 bg-white/80 backdrop-blur p-2 rounded-full text-rose-500 shadow-md"
              >
                تغيير
              </button>
            )}
          </>
        ) : (
          <>
            <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Upload className="text-indigo-600" size={32} />
            </div>
            <p className="text-sm font-bold text-indigo-400">اضغط لرفع رسمة</p>
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleFileChange} 
              className="absolute inset-0 opacity-0 cursor-pointer" 
            />
          </>
        )}
      </div>

      {!feedback && image && (
        <button
          onClick={handleRate}
          disabled={loading}
          className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-indigo-100 disabled:bg-indigo-300 flex items-center justify-center gap-2"
        >
          {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={20} />}
          {loading ? 'جاري التحليل...' : 'ابدأ التقييم'}
        </button>
      )}

      {feedback && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-4">
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-indigo-50 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full -mr-16 -mt-16 opacity-50" />
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-amber-100 rounded-full mb-4">
                <span className="text-3xl font-black text-amber-600">{feedback.score}</span>
                <span className="text-sm text-amber-400 font-bold">/10</span>
              </div>
              <h3 className="text-xl font-black text-gray-800 mb-2">رائع جداً!</h3>
              <p className="text-gray-600 leading-relaxed italic">"{feedback.comment}"</p>
            </div>
          </div>
          
          <button
            onClick={() => { setFeedback(null); setImage(null); }}
            className="w-full py-3 bg-gray-100 text-gray-600 rounded-2xl font-bold"
          >
            تجربة رسمة أخرى
          </button>
        </div>
      )}
    </div>
  );
};

export default RateDrawing;
