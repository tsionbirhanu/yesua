"use client";

import React, { useState } from 'react';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { Mail, Phone, MapPin, Loader2, ArrowRight } from 'lucide-react';

// Shadcn UI Imports
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Toast, { ToastType } from '@/components/ui/Toast';

const ContactPage = () => {
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setToast({ 
        message: "Message sent! We'll get back to you soon.", 
        type: 'success' 
      });
      e.currentTarget.reset();
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-slate-50/50">
      <Navbar />

      {/* ── HERO SECTION ── */}
      <section className="relative pt-32 pb-24 px-6 overflow-hidden">
        {/* Soft Decorative Elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -mr-64 -mt-64" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-secondary/40 rounded-full blur-3xl -ml-32 -mb-32" />

        <div className="max-w-6xl mx-auto relative z-10">
          <span className="inline-block px-4 py-1.5 mb-6 text-[10px] font-bold tracking-[0.3em] uppercase bg-primary/10 text-primary rounded-full">
            Contact Us
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-primary leading-tight tracking-tight max-w-2xl mb-6">
            Let&apos;s start a conversation
          </h1>
          <p className="text-slate-500 text-lg md:text-xl font-medium max-w-xl leading-relaxed">
            Whether you want to sell your crafts, need support, or just want to say hello — we&apos;re always listening.
          </p>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="max-w-6xl mx-auto px-6 -mt-12 pb-24 relative z-20">
        <Card className="border-none shadow-[0_32px_64px_-15px_rgba(0,0,0,0.05)] overflow-hidden rounded-[2.5rem] bg-white/80 backdrop-blur-xl">
          <div className="grid grid-cols-1 lg:grid-cols-5">
            
            {/* LEFT — Contact Info */}
            <div className="lg:col-span-2 bg-secondary/10 p-10 md:p-14 flex flex-col justify-between border-r border-slate-100">
              <div className="space-y-12">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Contact Information</h2>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed">
                    Reach out through any channel and our team will respond within 24 hours.
                  </p>
                </div>

                <div className="space-y-8">
                  {[
                    { icon: Mail, label: 'Email', value: 'hello@yesua.et', sub: '24/7 online support' },
                    { icon: Phone, label: 'Phone', value: '+251 911 00 00 00', sub: 'Mon–Sat, 9am–6pm EAT' },
                    { icon: MapPin, label: 'Location', value: 'Addis Ababa, Ethiopia', sub: 'Bole Sub-city' },
                  ].map((item) => (
                    <div key={item.label} className="flex gap-5 group">
                      <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                        <item.icon size={20} className="text-primary group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400 mb-1">{item.label}</p>
                        <p className="text-slate-900 font-bold text-sm">{item.value}</p>
                        <p className="text-slate-400 text-xs mt-0.5">{item.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-16">
                <p className="text-slate-400 text-[10px] uppercase tracking-widest font-bold mb-4">Follow Us</p>
                <div className="flex gap-3">
                  {['FB', 'TG', 'IG'].map((social) => (
                    <Button key={social} variant="ghost" size="icon" className="w-11 h-11 rounded-xl bg-white/50 hover:bg-primary hover:text-white transition-all">
                      <span className="text-[10px] font-bold">{social}</span>
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT — Form */}
            <div className="lg:col-span-3 p-10 md:p-14 bg-white">
              <h2 className="text-2xl font-bold text-slate-900 mb-10">Send a Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 ml-1">Your Name</label>
                    <Input required name="name" placeholder="Tigist Alemu" className="bg-slate-50 border-none h-14 rounded-xl focus-visible:ring-primary/20" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 ml-1">Email Address</label>
                    <Input required name="email" type="email" placeholder="tigist@example.com" className="bg-slate-50 border-none h-14 rounded-xl focus-visible:ring-primary/20" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 ml-1">Subject</label>
                  <Input required name="subject" placeholder="How can we help?" className="bg-slate-50 border-none h-14 rounded-xl focus-visible:ring-primary/20" />
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 ml-1">I am a...</label>
                  <Select required name="role">
                    <SelectTrigger className="bg-slate-50 border-none h-14 rounded-xl focus:ring-primary/20">
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="buyer">Buyer / Customer</SelectItem>
                      <SelectItem value="seller">Seller / Artisan</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 ml-1">Message</label>
                  <Textarea 
                    required
                    name="message"
                    placeholder="Tell us about your inquiry..." 
                    className="bg-slate-50 border-none min-h-[150px] rounded-xl focus-visible:ring-primary/20 resize-none p-4" 
                  />
                </div>

                <Button 
                  type="submit" 
                  disabled={loading}
                  className="w-full md:w-auto px-10 h-14 rounded-2xl bg-primary hover:bg-primary/90 text-white font-bold shadow-xl shadow-primary/20 transition-all hover:-translate-y-1"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <ArrowRight size={18} className="ml-2" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </Card>
      </section>

      {/* ── STATS STRIP ── */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-primary">
          {[
            { number: '24h', label: 'Response', desc: 'Average reply time.' },
            { number: '500+', label: 'Artisans', desc: 'Local women supported.' },
            { number: '100%', label: 'Handmade', desc: 'Authentic Ethiopian craft.' },
          ].map((item) => (
            <div key={item.label} className="p-10 rounded-[2.5rem] bg-white border border-slate-100 text-center md:text-left shadow-sm hover:shadow-md transition-shadow">
              <p className="text-4xl font-bold text-slate-900 mb-2">{item.number}</p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">{item.label}</p>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </main>
  );
};

export default ContactPage;