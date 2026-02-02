
import React, { useState } from 'react';
import { analyzeDrawing } from '../services/geminiService';
import { DrawingFeedback } from '../types';
import { Search, Loader2, Fingerprint, ShieldAlert, ShieldCheck } from 'lucide-react';

interface AiDetectorProps {
  onComplete: () => void;
}

const AiDetector: React.FC<AiDetectorProps> = ({ onComplete }) => {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DrawingFeedback | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleDetect = async () => {
    if (!image) return;
    setLoading(true);
    const base64Data = image.split(',')[1];
    const data = await analyzeDrawing(base64Data, 'detect');
    setResult(data);
    setLoading(false);
    onComplete();
  };

  return (
    <div className="p-5 space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-black text-gray-800">كاشف الذكاء الاصطناعي</h2>
        <p className="text-gray-500 text-sm">هل هذه الرسمة حقيقية أم مولدة آلياً؟</p>
      </div>

      {!result ? (
        <div className="space-y-4">
          <div className="aspect-square bg-slate-100 rounded-3xl border-4 border-white shadow-inner flex flex-col items-center justify-center relative overflow-hidden group">
            {image ? (
              <img src={image} className="w-full h-full object-cover" />
            ) : (
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-4 group-hover:rotate-6 transition-transform">
                  <Fingerprint className="text-indigo-600" size={32} />
                </div>
                <p className="text-sm font-bold text-gray-400">ارفع صورة للكشف عنها</p>
                <input type="file" accept="image/*" onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer" />
              </div>
            )}
          </div>
          {image && (
            <button
              onClick={handleDetect}
              disabled={loading}
              className="w-full py-4 bg-indigo-900 text-white rounded-2xl font-black shadow-xl disabled:bg-slate-400 flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Search size={20} />}
              {loading ? 'جاري الفحص المجهري...' : 'افحص الآن'}
            </button>
          )}
        </div>
      ) : (
        <div className="animate-in slide-in-from-bottom-8 duration-700">
          <div className={`p-8 rounded-3xl text-center shadow-xl border-4 ${result.isAiGenerated ? 'bg-rose-50 border-rose-100' : 'bg-emerald-50 border-emerald-100'}`}>
            <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6 ${result.isAiGenerated ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'}`}>
              {result.isAiGenerated ? <ShieldAlert size={48} /> : <ShieldCheck size={48} />}
            </div>
            <h3 className={`text-2xl font-black mb-2 ${result.isAiGenerated ? 'text-rose-700' : 'text-emerald-700'}`}>
              {result.isAiGenerated ? 'ذكاء اصطناعي (AI)' : 'رسم بشري حقيقي'}
            </h3>
            <p className="text-sm text-gray-600 mb-4 px-4">{result.comment}</p>
            <div className="flex items-center justify-center gap-2 bg-white/50 py-2 rounded-full inline-flex px-6 border border-white">
              <span className="text-xs font-bold text-gray-500">نسبة التأكد:</span>
              <span className="font-black text-indigo-600">{Math.round((result.confidence || 0) * 100)}%</span>
            </div>
          </div>
          
          <button
            onClick={() => { setResult(null); setImage(null); }}
            className="w-full mt-6 py-3 bg-gray-200 text-gray-600 rounded-2xl font-bold"
          >
            فحص صورة أخرى
          </button>
        </div>
      )}
    </div>
  );
};

export default AiDetector;
