import React, { useState } from 'react';
import { Copy, Check, Lightbulb, TrendingUp } from 'lucide-react';
import { PriceResult } from '@/types/ai';

interface AIPriceResultProps {
  result: PriceResult;
  onFollowUp: () => void;
}

export const AIPriceResult: React.FC<AIPriceResultProps> = ({ 
  result, 
  onFollowUp 
}) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result.recommended_price.toString());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 pb-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 rounded-3xl p-8 shadow-sm">
        <div className="text-center space-y-2 mb-8">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-green-600">Recommended Price</p>
          <h2 className="text-5xl font-black text-[#1a2b4b] tracking-tighter italic">
            <span className="text-2xl not-italic mr-1">ETB</span>
            {result.recommended_price.toLocaleString()}
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/60 p-4 rounded-2xl border border-white flex flex-col items-center">
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Minimum</span>
            <span className="font-bold text-gray-900">ETB {result.min_price.toLocaleString()}</span>
          </div>
          <div className="bg-[#1a2b4b] p-4 rounded-2xl flex flex-col items-center text-white">
            <span className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">Premium</span>
            <span className="font-bold">ETB {result.premium_price.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-100 rounded-3xl p-8 space-y-8 shadow-sm">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              <TrendingUp size={20} />
            </div>
            <h4 className="font-black text-gray-900 tracking-tight">Why this price?</h4>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed font-medium pl-2 border-l-2 border-blue-100 ml-5">
            {result.explanation}
          </p>
        </div>

        <div className="space-y-4 pt-4 border-t border-gray-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
              <Lightbulb size={20} />
            </div>
            <h4 className="font-black text-gray-900 tracking-tight">Pricing Tips</h4>
          </div>
          <ul className="space-y-3 pl-13">
            {result.tips.map((tip, i) => (
              <li key={i} className="text-xs text-gray-500 font-bold flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-1.5 shrink-0" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={copyToClipboard}
          className={`flex-1 h-16 rounded-2xl font-black text-lg transition-all shadow-xl flex items-center justify-center gap-3 ${
            copied 
              ? 'bg-green-500 text-white shadow-green-500/20' 
              : 'bg-green-600 text-white shadow-green-600/20 hover:bg-green-700 hover:scale-[1.02] active:scale-95'
          }`}
        >
          {copied ? (
            <>
              <Check size={20} />
              Copied!
            </>
          ) : (
            <>
              <Copy size={20} />
              Use This Price
            </>
          )}
        </button>
        <button
          onClick={onFollowUp}
          className="flex-1 h-16 bg-white border border-gray-100 text-[#1a2b4b] rounded-2xl font-black text-lg hover:shadow-lg hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 shadow-sm"
        >
          Ask Follow-up
        </button>
      </div>
    </div>
  );
};

