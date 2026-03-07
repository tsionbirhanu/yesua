"use client";

import React from 'react';
import Navbar from '@/components/home/Navbar';
import HomeFooter from '@/components/home/Footer';
import { ShieldCheck, Zap, Users, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const AboutPage = () => {
  const values = [
    {
      icon: ShieldCheck,
      title: 'Trust',
      desc: 'We verify every seller and agent on our platform to ensure authentic products and secure transactions.',
      color: 'bg-blue-50 text-blue-600'
    },
    {
      icon: Zap,
      title: 'Speed',
      desc: 'Our optimized logistics and local agent network ensure fast delivery from the artisan to your doorstep.',
      color: 'bg-amber-50 text-amber-600'
    },
    {
      icon: Users,
      title: 'Community',
      desc: 'We are more than a marketplace. We are a community empowering women artisans across Ethiopia.',
      color: 'bg-purple-50 text-purple-600'
    }
  ];

  const team = [
    { name: 'Helen Tadesse', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400' },
    { name: 'Dawit Mekonnen', role: 'Head of Operations', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400' },
    { name: 'Sara Solomon', role: 'Artisan Relations', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400' }
  ];

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#f5f0eb] -z-10 rounded-l-[10rem]" />
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <h1 className="text-6xl md:text-7xl font-black text-[#1a2b4b] tracking-tighter leading-[1.1]">
              Empowering Ethiopia's <span className="text-[#5f230c]">Handmade</span> Heritage
            </h1>
            <p className="text-xl text-gray-500 font-medium leading-relaxed max-w-xl mx-auto lg:mx-0">
              YESUA is a dedicated marketplace connecting talented women artisans with the global market, preserving traditional crafts while creating sustainable income.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="/register" className="bg-[#5f230c] text-white font-black px-10 py-5 rounded-2xl hover:bg-[#7a2e0f] transition-all shadow-xl shadow-[#5f230c]/20 flex items-center justify-center gap-2 group">
                Join our mission
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="w-full aspect-square rounded-[3rem] overflow-hidden shadow-2xl rotate-3 scale-95 border-8 border-white">
              <img src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&q=80&w=800" alt="Artisan at work" className="w-full h-full object-cover -rotate-3 scale-110" />
            </div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-amber-400 rounded-[2.5rem] -z-10 -rotate-6" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl font-black text-[#1a2b4b] tracking-tighter uppercase">Our Core Values</h2>
            <div className="w-20 h-2 bg-[#5f230c] mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {values.map((v) => (
              <div key={v.title} className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 ${v.color} group-hover:scale-110 transition-transform duration-300`}>
                  <v.icon size={32} />
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-4">{v.title}</h3>
                <p className="text-gray-500 font-medium leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl font-black text-[#1a2b4b] tracking-tighter uppercase">Meet Our Team</h2>
            <p className="text-gray-400 font-bold tracking-widest uppercase text-xs">The faces behind YESUA</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {team.map((m) => (
              <div key={m.name} className="text-center group">
                <div className="w-full aspect-[4/5] rounded-[3rem] overflow-hidden mb-8 shadow-lg grayscale hover:grayscale-0 transition-all duration-500 border-4 border-gray-50 group-hover:border-[#5f230c]/20">
                  <img src={m.image} alt={m.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-1">{m.name}</h3>
                <p className="text-[#5f230c] font-black uppercase tracking-widest text-[10px]">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto bg-[#1a2b4b] rounded-[4rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[100px] -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-500/10 blur-[100px] translate-y-1/2 -translate-x-1/2" />
          
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 relative z-10 leading-tight">
            Ready to Support <br />
            <span className="text-amber-400 font-serif italic">Ethiopian Artistry?</span>
          </h2>
          <Link href="/register" className="inline-block bg-white text-[#1a2b4b] font-black px-12 py-5 rounded-2xl hover:bg-amber-400 hover:scale-105 transition-all shadow-xl relative z-10 text-lg">
            Join YESUA Today
          </Link>
        </div>
      </section>

      <HomeFooter />
    </main>
  );
};

export default AboutPage;

