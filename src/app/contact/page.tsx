"use client";

import React, { useState } from 'react';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { Mail, Phone, MapPin, Send, Loader2, ArrowRight } from 'lucide-react';
import Toast, { ToastType } from '@/components/ui/Toast';

const ContactPage = () => {
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setToast({ message: "Message sent! We'll get back to you soon.", type: 'success' });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  const inputClass = (name: string) =>
    `w-full bg-transparent border-b-2 py-4 px-0 outline-none text-black placeholder-black/30 font-light text-base transition-all duration-300 ${
      focused === name ? 'border-black' : 'border-black/20'
    }`;

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* ── HERO BAND ── */}
      <section className="bg-white pt-36 pb-20 px-6 relative overflow-hidden border-b border-black/8">
        {/* decorative circles */}
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full border border-black/5" />
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full border border-black/5" />
        <div className="absolute bottom-0 left-1/4 w-px h-32 bg-gradient-to-t from-black/10 to-transparent" />

        <div className="max-w-6xl mx-auto">
          <p className="text-black/40 text-xs font-bold uppercase tracking-[0.4em] mb-6">
            Contact Us
          </p>
          <h1 className="text-5xl md:text-7xl font-black text-black leading-[1.05] tracking-tight max-w-2xl">
            Let&apos;s start a{' '}
            <span className="relative inline-block">
              conversation
              <span className="absolute -bottom-2 left-0 w-full h-[3px] bg-black rounded-full" />
            </span>
          </h1>
          <p className="mt-8 text-black/40 text-lg font-light max-w-xl leading-relaxed">
            Whether you want to sell your crafts, need support, or just want to say hello — we&apos;re always listening.
          </p>
        </div>
      </section>

      {/* ── MAIN GRID ── */}
      <section className="max-w-6xl mx-auto px-6 -mt-1">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 shadow-xl border border-black/8 rounded-b-3xl overflow-hidden">

          {/* LEFT — contact info (white bg) */}
          <div className="lg:col-span-2 bg-white border-r border-black/8 p-10 md:p-14 flex flex-col justify-between">
            <div>
              <h2 className="text-black text-2xl font-black mb-2">Contact Information</h2>
              <p className="text-black/40 text-sm font-light mb-12 leading-relaxed">
                Reach out through any channel and our team will respond within 24 hours.
              </p>

              <div className="space-y-10">
                {[
                  {
                    icon: Mail,
                    label: 'Email',
                    value: 'hello@yesua.et',
                    sub: 'We reply within 24 hours',
                  },
                  {
                    icon: Phone,
                    label: 'Phone',
                    value: '+251 911 00 00 00',
                    sub: 'Mon–Sat, 9am–6pm EAT',
                  },
                  {
                    icon: MapPin,
                    label: 'Location',
                    value: 'Addis Ababa, Ethiopia',
                    sub: 'Bole Sub-city, Woreda 03',
                  },
                ].map((item) => (
                  <div key={item.label} className="flex gap-5 group">
                    <div className="w-10 h-10 rounded-xl bg-black/5 flex items-center justify-center shrink-0 group-hover:bg-black/10 transition-colors">
                      <item.icon size={18} className="text-black" />
                    </div>
                    <div>
                      <p className="text-black/40 text-[10px] uppercase tracking-widest font-bold mb-1">
                        {item.label}
                      </p>
                      <p className="text-black font-bold text-sm">{item.value}</p>
                      <p className="text-black/30 text-xs mt-0.5">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social row */}
            <div className="mt-16">
              <p className="text-black/30 text-[10px] uppercase tracking-widest font-bold mb-4">
                Follow Us
              </p>
              <div className="flex gap-3">
                {[
                  { label: 'FB', href: 'https://facebook.com' },
                  { label: 'TG', href: 'https://t.me' },
                  { label: 'IG', href: 'https://instagram.com' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-black/5 flex items-center justify-center hover:bg-black/10 transition-colors"
                  >
                    <span className="text-black/60 text-[10px] font-black">{s.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — form (white bg) */}
          <div className="lg:col-span-3 bg-white p-10 md:p-14">
            <h2 className="text-black text-2xl font-black mb-2">Send a Message</h2>
            <p className="text-black/30 text-sm font-light mb-12">
              Fill out the form and we&apos;ll be in touch shortly.
            </p>

            <form onSubmit={handleSubmit} className="space-y-10">
              {/* Name + Email row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                  <label className="text-black/40 text-[10px] uppercase tracking-widest font-bold block mb-1">
                    Your Name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Tigist Alemu"
                    className={inputClass('name')}
                    onFocus={() => setFocused('name')}
                    onBlur={() => setFocused(null)}
                  />
                </div>
                <div>
                  <label className="text-black/40 text-[10px] uppercase tracking-widest font-bold block mb-1">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="tigist@example.com"
                    className={inputClass('email')}
                    onFocus={() => setFocused('email')}
                    onBlur={() => setFocused(null)}
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="text-black/40 text-[10px] uppercase tracking-widest font-bold block mb-1">
                  Subject
                </label>
                <input
                  required
                  type="text"
                  placeholder="How can we help you?"
                  className={inputClass('subject')}
                  onFocus={() => setFocused('subject')}
                  onBlur={() => setFocused(null)}
                />
              </div>

              {/* Role */}
              <div>
                <label className="text-black/40 text-[10px] uppercase tracking-widest font-bold block mb-1">
                  I am a...
                </label>
                <select
                  className={`${inputClass('role')} cursor-pointer`}
                  onFocus={() => setFocused('role')}
                  onBlur={() => setFocused(null)}
                  style={{ background: 'transparent' }}
                >
                  <option value="" style={{ background: '#ffffff' }}>Select your role</option>
                  <option value="buyer" style={{ background: '#ffffff' }}>Buyer / Customer</option>
                  <option value="seller" style={{ background: '#ffffff' }}>Seller / Artisan</option>
                  <option value="agent" style={{ background: '#ffffff' }}>Agent</option>
                  <option value="other" style={{ background: '#ffffff' }}>Other</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="text-black/40 text-[10px] uppercase tracking-widest font-bold block mb-1">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell us about your inquiry, question, or feedback..."
                  className={`${inputClass('message')} resize-none`}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused(null)}
                />
              </div>

              {/* Submit */}
              <button
                disabled={loading}
                type="submit"
                className="group flex items-center gap-3 bg-black text-white px-8 py-4 rounded-2xl font-black text-sm hover:bg-black/80 transition-all duration-300 disabled:opacity-60 shadow-lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" size={18} />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                    <ArrowRight
                      size={16}
                      className="ml-1 -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all"
                    />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ── BOTTOM STRIP ── */}
      <section className="bg-white border-t border-black/8 py-16 px-6 mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              {
                number: '24h',
                label: 'Response Time',
                desc: 'We reply to every message within one business day.',
              },
              {
                number: '500+',
                label: 'Artisans Supported',
                desc: 'Ethiopian women growing their businesses with YESUA.',
              },
              {
                number: '100%',
                label: 'Handmade',
                desc: 'Every product on our platform is crafted by hand.',
              },
            ].map((item, i) => (
              <div
                key={item.number}
                className={`p-8 ${i < 2 ? 'md:border-r border-black/8' : ''}`}
              >
                <p className="text-5xl font-black text-black mb-2">{item.number}</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-black/40 mb-3">
                  {item.label}
                </p>
                <p className="text-black/40 text-sm font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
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