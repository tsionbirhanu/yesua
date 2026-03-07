import React from "react";
import { Bot, User } from "lucide-react";
import { AIMessage } from "@/types/ai";

interface AIMessageBubbleProps {
  message: AIMessage;
}

export const AIMessageBubble: React.FC<AIMessageBubbleProps> = ({
  message,
}) => {
  const isAssistant = message.role === "assistant";

  return (
    <div
      className={`flex items-start gap-3 ${
        isAssistant ? "justify-start" : "justify-end"
      }`}>
      {isAssistant && (
        <div className="w-8 h-8 bg-brown-700 rounded-lg flex items-center justify-center text-white flex-shrink-0 mt-1 shadow-sm">
          <Bot size={16} />
        </div>
      )}
      <div
        className={`max-w-[85%] px-5 py-4 rounded-3xl text-sm font-medium leading-relaxed ${
          isAssistant
            ? "bg-white text-gray-800 border border-gray-100 shadow-sm rounded-tl-none"
            : "bg-blue-600 text-white shadow-md rounded-tr-none"
        }`}>
        <div className="whitespace-pre-wrap">{message.content}</div>
        <div
          className={`text-[10px] mt-2 opacity-50 font-black uppercase tracking-widest ${
            isAssistant ? "text-gray-400" : "text-blue-100"
          }`}>
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      </div>
      {!isAssistant && (
        <div className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 flex-shrink-0 mt-1">
          <User size={16} />
        </div>
      )}
    </div>
  );
};

export const AITypingIndicator: React.FC = () => {
  return (
    <div className="flex items-start gap-3 justify-start animate-in fade-in duration-300">
      <div className="w-8 h-8 bg-brown-700 rounded-lg flex items-center justify-center text-white flex-shrink-0 shadow-sm">
        <Bot size={16} />
      </div>
      <div className="bg-white border border-gray-100 px-5 py-4 rounded-3xl rounded-tl-none shadow-sm flex items-center gap-1">
        <div
          className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce"
          style={{ animationDelay: "0ms" }}
        />
        <div
          className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce"
          style={{ animationDelay: "150ms" }}
        />
        <div
          className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce"
          style={{ animationDelay: "300ms" }}
        />
      </div>
    </div>
  );
};
