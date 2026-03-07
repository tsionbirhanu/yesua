import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, User, Bot, Loader2 } from "lucide-react";
import { AIMessageBubble, AITypingIndicator } from "./AIMessageBubble";
import { AIQuickPrompts } from "./AIQuickPrompts";
import { useAI } from "@/hooks/useAI";
import { AIMessage } from "@/types/ai";

interface AIChatTabProps {
  language: "en" | "am";
  onLanguageToggle: () => void;
  initialPayload?: any;
  onClearPayload: () => void;
  token?: string | null;
}

export const AIChatTab: React.FC<AIChatTabProps> = ({
  language,
  onLanguageToggle,
  initialPayload,
  onClearPayload,
  token,
}) => {
  const [messages, setMessages] = useState<AIMessage[]>([]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const { callAI, isLoading } = useAI(token);

  // Handle incoming payload (e.g. from Generate Description button)
  useEffect(() => {
    if (
      initialPayload?.type === "product_description" &&
      initialPayload?.name
    ) {
      handleSend(
        `Write a professional and engaging product description for my ${initialPayload.name}. Focus on handmade quality and Ethiopian heritage.`,
      );
      onClearPayload();
    }
  }, [initialPayload]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async (text: string = input) => {
    if (!text.trim() || isLoading) return;

    const userMsg: AIMessage = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    try {
      const interaction_type =
        initialPayload?.type === "product_description"
          ? "product_description"
          : "general";
      const response = await callAI({
        prompt: text,
        interaction_type: interaction_type as any,
        language: language,
      });

      const assistantMsg: AIMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response.response || response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      // Error handled by hook, but we can show it in chat
      const errorMsg: AIMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          err.message ||
          "I'm sorry, I'm having trouble connecting right now. Please try again later.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    }
  };

  const handleUseDescription = (text: string) => {
    window.dispatchEvent(
      new CustomEvent("yesua-ai-feedback", {
        detail: { type: "description", value: text },
      }),
    );
  };

  return (
    <div className="flex flex-col h-full bg-gray-50/50">
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.length === 0 && (
          <div className="space-y-6 pt-4">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-brown-700 rounded-xl flex items-center justify-center text-white">
                  <Sparkles size={20} />
                </div>
                <h4 className="font-black text-gray-900 tracking-tight">
                  Selam! 👋
                </h4>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed font-medium">
                I'm your YESUA business assistant. I'm here to help Ethiopian
                women artisans grow their handmade businesses. How can I help
                you today?
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">
                Suggested for you
              </p>
              <AIQuickPrompts onSelect={handleSend} />
            </div>
          </div>
        )}

        {messages.map((m) => (
          <div key={m.id} className="space-y-2">
            <AIMessageBubble message={m} />
            {m.role === "assistant" &&
              messages.some((prev) =>
                prev.content.includes(
                  "Write a professional and engaging product description",
                ),
              ) && (
                <div className="flex justify-start pl-11">
                  <button
                    onClick={() => handleUseDescription(m.content)}
                    className="px-4 py-2 bg-blue-50 text-brown-600 border border-blue-200 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                    Use this description
                  </button>
                </div>
              )}
          </div>
        ))}

        {isLoading && <AITypingIndicator />}
      </div>

      <div className="p-4 bg-white border-t border-gray-100 sticky bottom-0">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-end gap-2 bg-gray-50 p-2 rounded-2xl border border-gray-100 focus-within:border-blue-600 transition-all shadow-inner">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Ask about your business..."
            className="flex-1 bg-transparent border-none outline-none px-4 py-3 text-sm font-bold text-gray-700 placeholder:text-gray-400 resize-none max-h-32"
            rows={1}
          />
          <div className="flex items-center gap-2 pb-1.5 pr-1.5">
            <button
              type="button"
              onClick={onLanguageToggle}
              className="h-10 px-3 bg-white border border-gray-200 text-blue-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:border-blue-600 transition-all">
              {language === "en" ? "EN" : "አማ"}
            </button>
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center hover:bg-blue-700 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 shadow-lg shadow-blue-600/20">
              {isLoading ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Send size={18} />
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
