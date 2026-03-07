import React from 'react';
import { LucideIcon } from 'lucide-react';
import Link from 'next/link';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: {
    label: string;
    href: string;
  };
}

const EmptyState: React.FC<EmptyStateProps> = ({ icon: Icon, title, description, action }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
      <div className="p-4 bg-white rounded-2xl shadow-sm mb-6 text-gray-400">
        <Icon size={48} strokeWidth={1.5} />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-500 max-w-sm mb-8 leading-relaxed">
        {description}
      </p>
      {action && (
        <Link 
          href={action.href}
          className="bg-[#5f230c] text-white font-bold px-8 py-3 rounded-xl hover:bg-[#7a2e0f] hover:scale-105 transition-all shadow-lg"
        >
          {action.label}
        </Link>
      )}
    </div>
  );
};

export default EmptyState;

