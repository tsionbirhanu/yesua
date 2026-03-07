"use client";

import React from 'react';
import { 
  Users, ShoppingBag, BarChart3, Settings, 
  Search, Bell, Plus, Camera, Phone, 
  MessageSquare, CheckCircle2, MapPin 
} from 'lucide-react';

const ManageCreators = () => {
  return (
    <div className="min-h-screen bg-[#FDF8F3] flex font-sans">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-transparent p-6 space-y-8 hidden lg:block">
        
        {/* EXACT LOGO FROM SCREENSHOT */}
        <div className="flex flex-col items-center w-fit mb-10 ml-2">
          <div className="w-10 h-10 mb-1">
             <img 
               src="https://raw.githubusercontent.com/Lucide-Icons/lucide/main/icons/layers.svg" 
               className="w-full h-full text-[#D4A017]" 
               alt="Logo Icon" 
               style={{ filter: 'invert(68%) sepia(58%) saturate(452%) hue-rotate(11deg) brightness(92%) contrast(89%)' }}
             />
          </div>
          <span className="text-[#2D333D] font-serif font-bold text-[13px] tracking-tighter">የሷ</span>
        </div>

        <nav className="space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-[#5C2D18] text-white rounded-xl font-medium shadow-lg shadow-orange-900/20">
            <Users size={20} /> Creators
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-white/50 rounded-xl transition-colors">
            <ShoppingBag size={20} /> Orders
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-white/50 rounded-xl transition-colors">
            <BarChart3 size={20} /> Analytics
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-white/50 rounded-xl transition-colors">
            <Settings size={20} /> Settings
          </button>
        </nav>

        {/* Your Impact Card */}
        <div className="mt-20 bg-[#FDEEE7] p-5 rounded-2xl space-y-4">
          <h3 className="text-[10px] font-bold text-[#5C2D18] uppercase tracking-widest">Your Impact</h3>
          <div className="flex justify-between items-center text-xs text-gray-600">
            <span>Women Assisted</span>
            <span className="font-bold text-gray-800">124</span>
          </div>
          <div className="flex justify-between items-center text-xs text-gray-600">
            <span>Active Listings</span>
            <span className="font-bold text-gray-800">482</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8">
        
        {/* EXACT HEADER FROM SCREENSHOT (image_5eda02.png) */}
        <header className="flex justify-between items-center bg-white rounded-2xl px-6 py-4 mb-10 shadow-sm border border-gray-50">
          <div className="relative flex-1 max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search creators or products..." 
              className="w-full pl-12 pr-4 py-3 bg-[#F0F4F8] rounded-xl text-sm border-none focus:ring-0 placeholder:text-gray-500 transition-all"
            />
          </div>
          
          <div className="flex items-center gap-8 ml-8">
            <div className="relative">
              <Bell className="text-gray-700 cursor-pointer" size={22} />
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-[#5C2D18] rounded-full border-2 border-white"></span>
            </div>
            
            <div className="h-10 w-px bg-gray-200"></div> {/* Vertical Divider */}

            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-[14px] font-bold text-gray-800 leading-tight">Sarah Jenkins</p>
                <p className="text-[11px] text-gray-500 font-medium">ID: #4421</p>
              </div>
              <div className="w-11 h-11 rounded-full bg-[#5E6B6B] border border-gray-100 shadow-sm flex items-center justify-center overflow-hidden">
                 {/* This matches the dark grey circle in the screenshot */}
              </div>
            </div>
          </div>
        </header>

        {/* Title and Action Button */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-serif font-bold text-[#2D333D]">Manage Creators</h1>
            <p className="text-sm text-gray-500 mt-1">Onboard and support women listing their local products.</p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-[#5C2D18] text-white rounded-xl font-bold text-sm shadow-lg shadow-orange-900/20 hover:bg-[#4a2413] transition-all">
            <Plus size={18} /> New Creator Profile
          </button>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* LEFT/CENTER COLUMN: Form */}
          <div className="xl:col-span-2 bg-white rounded-[32px] p-6 md:p-10 shadow-sm border border-gray-50">
            <div className="flex items-center gap-2 mb-8">
              <div className="p-1 bg-[#FDEEE7] rounded-full text-[#5C2D18] shadow-sm"><Plus size={14} strokeWidth={3} /></div>
              <h2 className="font-serif font-bold text-xl text-gray-800">Quick List: New Product for Creator</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Form Side 1 */}
              <div className="space-y-5">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Creator Name</label>
                  <input type="text" placeholder="e.g. Maria Silva" className="w-full p-4 border border-gray-100 rounded-xl bg-gray-50/30 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#5C2D18]" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Phone Number</label>
                    <input type="text" placeholder="+251...." className="w-full p-4 border border-gray-100 rounded-xl bg-gray-50/30 focus:bg-white focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Location</label>
                    <input type="text" placeholder="District/City" className="w-full p-4 border border-gray-100 rounded-xl bg-gray-50/30 focus:bg-white focus:outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Product Details</label>
                  <textarea rows={4} placeholder="Hand-woven basket with floral patterns..." className="w-full p-4 border border-gray-100 rounded-xl bg-gray-50/30 focus:bg-white focus:outline-none resize-none" />
                </div>
              </div>

              {/* Form Side 2 (Photo Upload) */}
              <div className="space-y-5">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Listing Price (USD)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-4 text-gray-400 font-medium">$</span>
                    <input type="text" placeholder="0.00" className="w-full pl-8 p-4 border border-gray-100 rounded-xl bg-gray-50/30 focus:bg-white focus:outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Product Photos</label>
                  <div className="border-2 border-dashed border-blue-100 rounded-2xl p-10 flex flex-col items-center justify-center bg-blue-50/10 cursor-pointer hover:bg-blue-50/30 transition-all group">
                    <Camera className="text-gray-400 mb-3 group-hover:scale-110 transition-transform" size={36} />
                    <p className="text-xs font-bold text-gray-800">Click to upload or drag photos</p>
                    <p className="text-[10px] text-gray-400 mt-1 italic">Up to 5 high-res photos</p>
                  </div>
                  <div className="flex gap-3 mt-4">
                    <div className="w-14 h-14 bg-[#C5BDB0] rounded-xl shadow-inner transition-transform hover:scale-105"></div>
                    <div className="w-14 h-14 bg-[#F5D7B1] rounded-xl shadow-inner transition-transform hover:scale-105"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-6 items-center mt-12">
              <button className="text-sm font-bold text-gray-400 hover:text-gray-600 transition-colors">Clear Form</button>
              <button className="px-10 py-4 bg-[#5C2D18] text-white rounded-xl font-bold text-sm shadow-xl shadow-[#5C2D18]/20 hover:bg-[#4a2413]">
                Save & Publish Listing
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Notifications & Map */}
          <div className="space-y-8">
            {/* Pending Orders Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-[#5C2D18] font-bold text-xl">!</span>
                <h3 className="font-bold text-[#2D333D]">Pending Order Notifications</h3>
              </div>
              
              <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-50 space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="w-12 h-12 bg-[#FDEEE7] rounded-full flex items-center justify-center text-[#5C2D18] shrink-0">
                    <ShoppingBag size={20} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-[13px] font-bold text-gray-800 leading-tight">Ceramic Vase (Set of 2)</h4>
                    <p className="text-[10px] text-gray-400 mt-0.5">Creator: Elena Rose • Order #8821</p>
                  </div>
                  <span className="text-[8px] font-extrabold bg-[#FEF9C3] text-[#854D0E] px-2 py-1 rounded-full uppercase tracking-tighter">Awaiting Notification</span>
                </div>
                <div className="flex gap-2">
                   <button className="p-2.5 bg-blue-50 text-blue-500 rounded-xl hover:bg-blue-100"><Phone size={14} /></button>
                   <button className="p-2.5 bg-green-50 text-green-500 rounded-xl hover:bg-green-100"><MessageSquare size={14} /></button>
                   <button className="p-2.5 bg-orange-50 text-orange-500 rounded-xl hover:bg-orange-100"><CheckCircle2 size={14} /></button>
                </div>
              </div>
            </div>

            {/* Density Map Section */}
            <div className="bg-white p-6 rounded-4xl shadow-sm border border-gray-50 space-y-4">
              <div className="flex items-center gap-2">
                <MapPin className="text-[#5C2D18]" size={18} />
                <h3 className="font-bold text-[#2D333D]">Creator Density</h3>
              </div>
              <div className="aspect-square bg-[#EEF2FF] rounded-[24px] overflow-hidden relative border border-gray-50">
                 <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-4 py-2 rounded-full shadow-2xl flex items-center gap-2 border border-gray-100">
                   <div className="w-2.5 h-2.5 bg-[#5C2D18] rounded-full animate-pulse"></div>
                   <span className="text-[11px] font-bold text-gray-800 whitespace-nowrap">12 Nearby Creators</span>
                 </div>
              </div>
              <p className="text-[11px] text-gray-400 italic text-center leading-relaxed">
                Most creators are concentrated in the Eastern District. Plan your next visit for Thursday.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ManageCreators;