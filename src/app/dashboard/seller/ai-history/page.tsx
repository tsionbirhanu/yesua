"use client";

import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/layout/PageHeader';
import { useAIHistory } from '@/hooks/useAIHistory';
import { Camera, Coins, Lightbulb, MessageSquare, ChevronDown, ChevronUp, Copy, Check, Loader2, Sparkles } from 'lucide-react';

const AIHistoryPage = () => {
  const [activeType, setActiveType] = useState('all');
  const { history, isLoading, hasMore, loadMore } = useAIHistory(activeType);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filterTabs = [
    { id: 'all', label: 'All' },
    { id: 'caption_generation', label: 'Captions', icon: <Camera size={14} /> },
    { id: 'price_suggestion', label: 'Price', icon: <Coins size={14} /> },
    { id: 'entrepreneurship_advice', label: 'Advice', icon: <Lightbulb size={14} /> },
    { id: 'product_description', label: 'Descriptions', icon: <MessageSquare size={14} /> }
  ];

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getBadgeColor = (type: string) => {
    switch (type) {
      case 'caption_generation': return 'bg-pink-50 text-pink-600 border-pink-100';
      case 'price_suggestion': return 'bg-green-50 text-green-600 border-green-100';
      case 'entrepreneurship_advice': return 'bg-purple-50 text-purple-600 border-purple-100';
      case 'product_description': return 'bg-blue-50 text-blue-600 border-blue-100';
      default: return 'bg-gray-50 text-gray-600 border-gray-100';
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'caption_generation': return <Camera size={14} />;
      case 'price_suggestion': return <Coins size={14} />;
      case 'entrepreneurship_advice': return <Lightbulb size={14} />;
      case 'product_description': return <MessageSquare size={14} />;
      default: return <Sparkles size={14} />;
    }
  };

  return (
    <DashboardLayout allowedRoles={['seller', 'agent']}>
      <PageHeader 
        title="AI Interaction History" 
        subtitle="Your previous AI-generated content and business advice."
      />

      <div className="flex flex-wrap gap-2 mb-10">
        {filterTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveType(tab.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all border-2 ${
              activeType === tab.id
                ? 'bg-[#1a2b4b] border-[#1a2b4b] text-white shadow-lg shadow-blue-900/20'
                : 'bg-white border-gray-100 text-gray-400 hover:border-gray-200'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {history.length > 0 ? (
          history.map((item) => (
            <div key={item.id} className="bg-white border border-gray-100 rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-[10px] font-black uppercase tracking-widest ${getBadgeColor(item.interaction_type)}`}>
                    {getIcon(item.interaction_type)}
                    {item.interaction_type.replace(/_/g, ' ')}
                  </div>
                  <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">
                    {new Date(item.created_at).toLocaleDateString('en-US', {
                      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                    })}
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Your Prompt</p>
                    <p className="text-gray-900 font-bold leading-relaxed">{item.prompt}</p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">AI Response</p>
                    <div className={`relative ${expandedId === item.id ? '' : 'max-h-32 overflow-hidden'}`}>
                      <div className="text-sm text-gray-600 font-medium leading-relaxed whitespace-pre-wrap">
                        {item.response}
                      </div>
                      {expandedId !== item.id && (
                        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                      className="flex items-center gap-2 text-xs font-black text-blue-600 hover:underline"
                    >
                      {expandedId === item.id ? (
                        <>Show less <ChevronUp size={14} /></>
                      ) : (
                        <>Show full <ChevronDown size={14} /></>
                      )}
                    </button>
                    <button
                      onClick={() => copyToClipboard(item.response, item.id)}
                      className="flex items-center gap-2 text-xs font-black text-gray-400 hover:text-gray-900 transition-colors"
                    >
                      {copiedId === item.id ? (
                        <span className="text-green-600 flex items-center gap-1"><Check size={14} /> Copied!</span>
                      ) : (
                        <span className="flex items-center gap-1"><Copy size={14} /> Copy</span>
                      )}
                    </button>
                  </div>
                  <div className="text-[10px] text-gray-300 font-black uppercase tracking-widest">
                    {item.tokens_used} tokens • {item.language}
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : !isLoading && (
          <div className="py-20 text-center space-y-4">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-200">
              <Sparkles size={40} />
            </div>
            <p className="text-gray-400 font-bold italic">No history found yet. Start interacting with YESUA AI!</p>
          </div>
        )}

        {hasMore && (
          <div className="pt-10 flex justify-center">
            <button
              onClick={loadMore}
              disabled={isLoading}
              className="px-10 py-4 bg-white border border-gray-100 rounded-2xl font-black text-sm text-[#1a2b4b] hover:shadow-lg transition-all flex items-center gap-3 disabled:opacity-50"
            >
              {isLoading ? <Loader2 size={18} className="animate-spin" /> : 'Load More History'}
            </button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default AIHistoryPage;

