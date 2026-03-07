"use client";

import React, { useState } from 'react';
import Navbar from '@/components/home/Navbar';
import HomeFooter from '@/components/home/Footer';
import { Mail, Phone, MapPin, Send, Loader2 } from 'lucide-react';
import Toast, { ToastType } from '@/components/ui/Toast';

const ContactPage = () => {
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setToast({ message: "Message sent! We'll get back to you soon.", type: 'success' });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-[#fcfaf7]">
      <Navbar />
      
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Left: Content */}
          <div className="space-y-12">
            <div className="space-y-6">
              <h1 className="text-6xl md:text-7xl font-black text-[#1a2b4b] tracking-tighter leading-tight">
                Get in <span className="text-[#5f230c]">Touch</span>
              </h1>
              <p className="text-xl text-gray-500 font-medium leading-relaxed max-w-lg">
                Have questions about our products or want to join as a seller? We're here to help you every step of the way.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8">
              {[
                { icon: Mail, label: 'Email Support', value: 'hello@yesua.et', color: 'bg-blue-50 text-blue-600' },
                { icon: Phone, label: 'Phone', value: '+251 911 00 00 00', color: 'bg-green-50 text-green-600' },
                { icon: MapPin, label: 'Headquarters', value: 'Addis Ababa, Ethiopia', color: 'bg-red-50 text-red-600' }
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-6 p-6 bg-white rounded-3xl border border-gray-100 shadow-sm group hover:shadow-md transition-shadow">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${item.color} transition-transform group-hover:scale-110`}>
                    <item.icon size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-0.5">{item.label}</p>
                    <p className="text-lg font-black text-[#1a2b4b]">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white p-10 md:p-14 rounded-[3.5rem] shadow-2xl border border-gray-50 relative">
            <div className="absolute top-0 left-0 w-24 h-24 bg-[#5f230c]/5 rounded-br-[4rem] -z-0" />
            
            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">Your Name</label>
                  <input required type="text" className="w-full h-14 bg-gray-50 border-2 border-transparent rounded-2xl px-6 outline-none focus:border-[#5f230c] focus:bg-white transition-all font-bold text-sm" placeholder="John Doe" />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">Email Address</label>
                  <input required type="email" className="w-full h-14 bg-gray-50 border-2 border-transparent rounded-2xl px-6 outline-none focus:border-[#5f230c] focus:bg-white transition-all font-bold text-sm" placeholder="john@example.com" />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">Subject</label>
                <input required type="text" className="w-full h-14 bg-gray-50 border-2 border-transparent rounded-2xl px-6 outline-none focus:border-[#5f230c] focus:bg-white transition-all font-bold text-sm" placeholder="How can we help?" />
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">Message</label>
                <textarea required rows={5} className="w-full bg-gray-50 border-2 border-transparent rounded-[2rem] p-8 outline-none focus:border-[#5f230c] focus:bg-white transition-all font-bold text-sm resize-none" placeholder="Tell us more about your inquiry..." />
              </div>

              <button
                disabled={loading}
                className="w-full h-16 bg-[#5f230c] text-white rounded-[1.25rem] font-black text-lg shadow-xl shadow-[#5f230c]/20 hover:bg-[#7a2e0f] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-70"
              >
                {loading ? <Loader2 className="animate-spin" size={24} /> : (
                  <>
                    <Send size={20} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      <HomeFooter />
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </main>
  );
};

export default ContactPage;

