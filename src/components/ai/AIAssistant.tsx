"use client";

import { useState } from "react";
import {
  MessageSquare,
  Sparkles,
  PenSquare,
  Coins,
  Lightbulb,
} from "lucide-react";
import { getClientToken } from "@/lib/utils/client-auth";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { AIChatTab } from "./AIChatTab";
import { AICaptionsTab } from "./AICaptionsTab";
import { AIPriceTab } from "./AIPriceTab";
import { AIAdviceTab } from "./AIAdviceTab";

type AITab = "chat" | "captions" | "price" | "advice";
type AIPayload = {
  type?: string;
  name?: string;
  question?: string;
} | null;

const tabs: Array<{ id: AITab; label: string; icon: React.ReactNode }> = [
  { id: "chat", label: "Chat", icon: <MessageSquare size={14} /> },
  { id: "captions", label: "Captions", icon: <PenSquare size={14} /> },
  { id: "price", label: "Pricing", icon: <Coins size={14} /> },
  { id: "advice", label: "Advice", icon: <Lightbulb size={14} /> },
];

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<AITab>("chat");
  const [language, setLanguage] = useState<"en" | "am">("en");
  const [token, setToken] = useState<string | null>(null);
  const [payload, setPayload] = useState<AIPayload>(null);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (nextOpen) setToken(getClientToken());
  };

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetTrigger asChild>
        <button
          aria-label="Open YESUA AI assistant"
          className="fixed bottom-6 right-6 z-40 flex items-center gap-3 rounded-full bg-blue-600 px-5 py-3 text-white shadow-xl shadow-blue-600/30 transition-all hover:scale-105 hover:bg-blue-700 active:scale-95">
          <Sparkles size={18} />
          <span className="text-xs font-black uppercase tracking-widest">
            AI Assistant
          </span>
        </button>
      </SheetTrigger>

      <SheetContent
        side="right"
        className="w-full max-w-[640px] p-0 bg-white border-l border-gray-100">
        <SheetTitle className="sr-only">YESUA AI Assistant</SheetTitle>
        <div className="flex h-full flex-col">
          <div className="border-b border-gray-100 bg-white px-4 pt-4">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brown-700 text-white">
                <Sparkles size={18} />
              </div>
              <div>
                <h3 className="text-sm font-black uppercase tracking-widest text-gray-900">
                  YESUA AI
                </h3>
                <p className="text-xs font-medium text-gray-500">
                  Smart support for artisan growth
                </p>
              </div>
            </div>

            <div className="mb-3 flex gap-1 rounded-2xl border border-gray-100 bg-gray-50 p-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-1 items-center justify-center gap-1 rounded-xl px-2 py-2 text-[10px] font-black uppercase tracking-wider transition-all ${
                    activeTab === tab.id
                      ? "bg-white text-blue-700 shadow-sm"
                      : "text-gray-400 hover:text-gray-700"
                  }`}>
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="min-h-0 flex-1">
            {activeTab === "chat" && (
              <AIChatTab
                language={language}
                onLanguageToggle={() =>
                  setLanguage((prev) => (prev === "en" ? "am" : "en"))
                }
                initialPayload={payload}
                onClearPayload={() => setPayload(null)}
                token={token}
              />
            )}

            {activeTab === "captions" && (
              <AICaptionsTab
                language={language}
                initialPayload={payload}
                onClearPayload={() => setPayload(null)}
                token={token}
              />
            )}

            {activeTab === "price" && (
              <AIPriceTab
                language={language}
                initialPayload={payload}
                onClearPayload={() => setPayload(null)}
                token={token}
              />
            )}

            {activeTab === "advice" && (
              <AIAdviceTab
                language={language}
                initialPayload={payload}
                onClearPayload={() => setPayload(null)}
                token={token}
              />
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
