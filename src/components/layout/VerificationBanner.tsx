"use client";

import React from 'react';
import { AlertCircle, Clock, XCircle, ChevronRight } from 'lucide-react';
import Link from 'next/link';

interface VerificationBannerProps {
  status: 'pending' | 'rejected' | 'approved';
  note?: string | null;
  role: 'seller' | 'agent';
}

const VerificationBanner: React.FC<VerificationBannerProps> = ({ status, note, role }) => {
  if (status === 'approved') return null;

  const config = {
    pending: {
      bg: 'bg-amber-50',
      border: 'border-amber-100',
      icon: <Clock className="text-amber-500" size={20} />,
      title: 'Verification Pending',
      text: 'Your account is currently under review by our admin team. Some features may be restricted until approved.',
      cta: 'View Status'
    },
    rejected: {
      bg: 'bg-red-50',
      border: 'border-red-100',
      icon: <XCircle className="text-red-500" size={20} />,
      title: 'Verification Rejected',
      text: note || 'Your application was rejected. Please review our requirements and resubmit.',
      cta: 'Resolve Now'
    }
  };

  const item = config[status as 'pending' | 'rejected'];

  return (
    <div className={`${item.bg} border ${item.border} p-5 rounded-2xl mb-8 flex items-start sm:items-center justify-between gap-4 shadow-sm`}>
      <div className="flex items-start sm:items-center gap-4">
        <div className="p-3 bg-white rounded-xl shadow-sm hidden sm:block">
          {item.icon}
        </div>
        <div>
          <h4 className="font-black text-gray-900 leading-tight mb-1">{item.title}</h4>
          <p className="text-gray-500 text-sm leading-relaxed">{item.text}</p>
        </div>
      </div>
      <Link 
        href={`/dashboard/${role}/verification`}
        className="shrink-0 flex items-center gap-1.5 text-sm font-black text-gray-900 bg-white px-4 py-2.5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all active:scale-95"
      >
        {item.cta}
        <ChevronRight size={16} />
      </Link>
    </div>
  );
};

export default VerificationBanner;

