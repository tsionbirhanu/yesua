"use client";

import React from 'react';
import { Bell, Search, Menu } from 'lucide-react';

interface DashboardTopbarProps {
  user: {
    full_name: string;
    role: string;
  };
  onMenuClick: () => void;
}

const DashboardTopbar: React.FC<DashboardTopbarProps> = ({ user, onMenuClick }) => {
  return (
    <header className="h-20 bg-white border-b border-gray-100 px-6 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="p-2.5 bg-gray-50 rounded-xl text-gray-500 hover:text-gray-900 lg:hidden"
        >
          <Menu size={20} />
        </button>
        <div className="hidden sm:flex items-center gap-2 px-4 py-2.5 bg-gray-50 rounded-xl border border-gray-100 w-80">
          <Search size={18} className="text-gray-400" />
          <input 
            type="text" 
            placeholder="Search everything..." 
            className="bg-transparent border-none outline-none text-sm w-full placeholder:text-gray-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-5">
        <button className="relative p-2.5 bg-gray-50 rounded-xl text-gray-500 hover:text-gray-900 transition-colors">
          <Bell size={20} />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="flex items-center gap-3 pl-5 border-l border-gray-100">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-black text-gray-900 leading-tight">{user.full_name}</p>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">{user.role}</p>
          </div>
          <div className="w-10 h-10 bg-[#f5f0eb] rounded-xl flex items-center justify-center text-[#5f230c] font-black shadow-inner border border-[#5f230c]/10">
            {user.full_name.charAt(0)}
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardTopbar;

