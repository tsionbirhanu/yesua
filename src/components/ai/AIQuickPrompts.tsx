import React from 'react';

interface AIQuickPromptsProps {
  onSelect: (prompt: string) => void;
}

export const AIQuickPrompts: React.FC<AIQuickPromptsProps> = ({ onSelect }) => {
  const prompts = [
    "Help me write captions",
    "Estimate my product price",
    "How do I get more customers?",
    "Write a product description",
    "Tips to grow my business",
    "How to list products on YESUA"
  ];

  return (
    <div className="grid grid-cols-2 gap-3 mb-6">
      {prompts.map((p) => (
        <button
          key={p}
          onClick={() => onSelect(p)}
          className="text-left text-xs bg-blue-50 border border-blue-200 text-blue-700 px-4 py-2.5 rounded-2xl hover:bg-blue-100 transition-all font-bold shadow-sm"
        >
          {p}
        </button>
      ))}
    </div>
  );
};

