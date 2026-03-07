import React, { useState } from "react";
import {
  ShoppingBag,
  Box,
  Share2,
  Coins,
  Star,
  Users,
  ArrowRight,
  Loader2,
  Sparkles,
} from "lucide-react";
import { useAI } from "@/hooks/useAI";

type AIAdvicePayload = {
  question?: string;
} | null;

interface AIAdviceTabProps {
  language: "en" | "am";
  initialPayload?: AIAdvicePayload;
  onClearPayload: () => void;
  token?: string | null;
}

export const AIAdviceTab: React.FC<AIAdviceTabProps> = ({
  language,
  initialPayload,
  onClearPayload,
  token,
}) => {
  const { callAI, isLoading } = useAI(token);
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const handleGetAdvice = React.useCallback(
    async (q: string = question) => {
      if (!q.trim()) return;

      try {
        const response = await callAI({
          prompt: q,
          interaction_type: "entrepreneurship_advice",
          language,
          context:
            "User is an Ethiopian woman artisan selling handmade products on YESUA marketplace",
        });

        setResult(response.response || response);
      } catch {
        // Hook-level error state already captures API errors.
      }
    },
    [callAI, language, question],
  );

  // Handle incoming payload
  React.useEffect(() => {
    if (initialPayload?.question) {
      setQuestion(initialPayload.question);
      handleGetAdvice(initialPayload.question);
      onClearPayload();
    }
  }, [initialPayload, handleGetAdvice, onClearPayload]);

  const quickAdvice = [
    {
      icon: <ShoppingBag size={18} />,
      title: "How to get my first customers",
      topic: "get first customers",
    },
    {
      icon: <Box size={18} />,
      title: "How to package my products",
      topic: "package handmade products",
    },
    {
      icon: <Share2 size={18} />,
      title: "Using social media to sell",
      topic: "social media marketing",
    },
    {
      icon: <Coins size={18} />,
      title: "Setting profitable prices",
      topic: "profitable pricing",
    },
    {
      icon: <Star size={18} />,
      title: "Getting good reviews",
      topic: "get positive reviews",
    },
    {
      icon: <Users size={18} />,
      title: "Working with an agent",
      topic: "work with YESUA agents",
    },
  ];

  if (result) {
    return (
      <div className="flex flex-col h-full bg-gray-50/50 p-6 overflow-y-auto space-y-6">
        <div className="flex items-center justify-between">
          <h4 className="font-black text-gray-900 tracking-tight">
            Business Advice
          </h4>
          <button
            onClick={() => {
              setResult(null);
              setQuestion("");
            }}
            className="text-xs text-black font-black uppercase tracking-widest hover:underline">
            Ask New
          </button>
        </div>

        <div className="bg-white border-l-4 border-brown-600 rounded-3xl p-8 shadow-sm space-y-6 animate-in slide-in-from-bottom-4 duration-500">
          <div className="prose prose-sm max-w-none text-gray-700 font-medium leading-relaxed whitespace-pre-wrap">
            {result}
          </div>
          <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
            <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">
              Was this helpful?
            </span>
            <div className="flex gap-2">
              <button className="p-2 hover:bg-gray-50 rounded-lg text-gray-400 hover:text-green-600 transition-colors">
                👍
              </button>
              <button className="p-2 hover:bg-gray-50 rounded-lg text-gray-400 hover:text-red-600 transition-colors">
                👎
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={() => {
            setResult(null);
          }}
          className="w-full h-16 bg-white border border-gray-100 text-[#1a2b4b] rounded-2xl font-black text-lg hover:shadow-lg hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 shadow-sm">
          Ask Follow-up
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white overflow-y-auto">
      <div className="p-8 space-y-10 pb-32">
        <div className="space-y-2">
          <h3 className="text-2xl font-black text-gray-900 tracking-tight">
            Grow Your Handmade Business
          </h3>
          <p className="text-sm text-gray-500 font-medium">
            Personalized advice for Ethiopian women artisans
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {quickAdvice.map((a) => (
            <button
              key={a.topic}
              onClick={() => handleGetAdvice(a.title)}
              className="flex flex-col items-start gap-4 p-5 border border-gray-100 rounded-[2rem] hover:border-purple-400 hover:bg-purple-50 transition-all text-left bg-white shadow-sm group">
              <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center group-hover:bg-white transition-colors shadow-inner">
                {a.icon}
              </div>
              <div className="flex items-center justify-between w-full">
                <span className="text-sm font-black text-gray-900 leading-tight pr-4">
                  {a.title}
                </span>
                <ArrowRight
                  size={14}
                  className="text-gray-300 group-hover:text-purple-600 group-hover:translate-x-1 transition-all"
                />
              </div>
            </button>
          ))}
        </div>

        <div className="space-y-4 pt-4">
          <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">
            Or ask your own question
          </label>
          <textarea
            className="w-full px-8 py-6 bg-gray-50 border-2 border-transparent rounded-[2.5rem] outline-none focus:border-purple-500 focus:bg-white transition-all font-bold text-sm resize-none"
            placeholder="e.g. How do I attract more buyers for my Gabi blankets?"
            rows={3}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
        </div>
      </div>

      <div className="p-6 bg-white border-t border-gray-100 sticky bottom-0">
        <button
          onClick={() => handleGetAdvice()}
          disabled={isLoading || !question.trim()}
          className="w-full h-16 bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-2xl font-black text-lg shadow-xl shadow-purple-500/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 flex items-center justify-center gap-3">
          {isLoading ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              Thinking about your business...
            </>
          ) : (
            <>
              <Sparkles size={20} />
              Get Business Advice
            </>
          )}
        </button>
      </div>
    </div>
  );
};
