import React, { useState } from 'react';
import { Copy, Check, RotateCcw, Facebook, Instagram, Send, Twitter, PlayCircle } from 'lucide-react';

interface AIPlatformCaptionProps {
  platform: string;
  caption: string;
  tone: string;
  onRegenerate: (platform: string) => void;
}

export const AIPlatformCaption: React.FC<AIPlatformCaptionProps> = ({ 
  platform, 
  caption, 
  tone, 
  onRegenerate 
}) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(caption);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getIcon = () => {
    switch (platform.toLowerCase()) {
      case 'facebook': return <Facebook size={18} className="text-blue-600" />;
      case 'instagram': return <Instagram size={18} className="text-pink-600" />;
      case 'telegram': return <Send size={18} className="text-blue-400" />;
      case 'twitter': return <Twitter size={18} className="text-blue-500" />;
      case 'tiktok': return <PlayCircle size={18} className="text-black" />;
      default: return null;
    }
  };

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 space-y-4 shadow-sm group hover:border-pink-200 transition-colors">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {getIcon()}
          <span className="font-black text-gray-900 capitalize tracking-tight">{platform}</span>
          <span className="text-[10px] bg-gray-50 text-gray-400 px-2 py-0.5 rounded-full font-black uppercase tracking-widest border border-gray-100">
            {tone}
          </span>
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onRegenerate(platform)}
            title="Regenerate this platform only"
            className="p-1.5 text-gray-400 hover:text-pink-600 rounded-lg hover:bg-pink-50 transition-all"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>
      
      <div className="relative bg-gray-50/50 p-4 rounded-xl text-sm text-gray-700 font-medium leading-relaxed whitespace-pre-wrap border border-transparent group-hover:border-pink-50 transition-all">
        {caption}
      </div>

      <button
        onClick={copyToClipboard}
        className={`w-full h-11 flex items-center justify-center gap-2 rounded-xl font-black text-sm transition-all shadow-sm ${
          copied 
            ? 'bg-green-500 text-white shadow-green-500/20' 
            : 'bg-white border border-gray-100 text-gray-600 hover:border-pink-600 hover:text-pink-600'
        }`}
      >
        {copied ? (
          <>
            <Check size={16} />
            Copied!
          </>
        ) : (
          <>
            <Copy size={16} />
            Copy Caption
          </>
        )}
      </button>
    </div>
  );
};

