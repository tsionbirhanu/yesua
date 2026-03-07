"use client";

import React, { useEffect, useRef } from 'react';
import Navbar from '@/components/home/Navbar';
import HomeFooter from '@/components/home/Footer';
import { ShieldCheck, Zap, Users, ArrowRight, Quote } from 'lucide-react';
import Link from 'next/link';

const AboutPage = () => {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = '1';
            (entry.target as HTMLElement).style.transform = 'translateY(0)';
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const values = [
    {
      icon: ShieldCheck,
      title: 'Trust',
      number: '01',
      desc: 'Every seller and agent is personally verified. Authentic products, secure transactions — guaranteed.',
    },
    {
      icon: Zap,
      title: 'Speed',
      number: '02',
      desc: 'Local agents and optimized logistics mean your order travels from artisan hands to your door — fast.',
    },
    {
      icon: Users,
      title: 'Community',
      number: '03',
      desc: 'We are a movement. A network of women artisans, agents, and buyers united by love for Ethiopian craft.',
    },
  ];

  const team = [
    {
      name: 'Helen Tadesse',
      role: 'Founder & CEO',
      bio: 'Former textile designer turned entrepreneur. Built YESUA to give Ethiopian artisans a global voice.',
      image: '/images/girls.jpg',
    },
    {
      name: 'Alem Mekonnen',
      role: 'Head of Operations',
      bio: 'Logistics expert with 10 years in Ethiopian e-commerce. Makes sure every order arrives perfectly.',
      image: '/images/girls4.jpg',
    },
    {
      name: 'Sonte Solomon',
      role: 'Artisan Relations',
      bio: 'Connects with artisans across Ethiopia. Speaks 4 languages. Passionate about craft preservation.',
      image: '/images/girl1.jpg',
    },
  ];

  const stats = [
    { number: '500+', label: 'Women Artisans' },
    { number: '12K+', label: 'Products Listed' },
    { number: '8', label: 'Ethiopian Regions' },
    { number: '4.9★', label: 'Avg Rating' },
  ];

  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <style>{`
        .reveal {
          opacity: 0;
          transform: translateY(32px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .reveal-delay-1 { transition-delay: 0.1s; }
        .reveal-delay-2 { transition-delay: 0.2s; }
        .reveal-delay-3 { transition-delay: 0.3s; }
      `}</style>

      <Navbar />

      {/* ── HERO ── */}
      <section className="pt-36 pb-0 px-6 relative">
        <div className="max-w-6xl mx-auto">

          {/* eyebrow */}
          <p className="text-black/30 text-[10px] font-black uppercase tracking-[0.5em] mb-8 reveal">
            About YESUA
          </p>

          {/* headline — massive editorial */}
          <h1 className="text-[clamp(3rem,9vw,8rem)] font-black text-[#5f230c] leading-[0.9] tracking-tighter max-w-4xl reveal reveal-delay-1">
            Made by hand.
            <br />
            Sold with
            <br />
            <em className="not-italic border-b-[6px] border-[#5f230c]">pride.</em>
          </h1>

          <p className="mt-10 text-black/50 text-xl font-light max-w-lg leading-relaxed reveal reveal-delay-2">
            YESUA is Ethiopia&apos;s dedicated marketplace for handmade crafts — connecting verified women artisans with buyers who care about authenticity.
          </p>

          <div className="mt-10 reveal reveal-delay-3">
            <Link
              href="/register"
              className="group inline-flex items-center gap-3 bg-black text-white font-black px-8 py-4 rounded-2xl hover:bg-black/80 transition-all text-sm"
            >
              Join Our Mission
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* hero image — bleeds to edge */}
        <div className="mt-16 max-w-6xl mx-auto grid grid-cols-3 gap-3 h-[420px]">
          <div className="col-span-2 rounded-3xl overflow-hidden">
            <img
              src="/images/girl1.jpg"
              alt="Ethiopian artisan weaving"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex-1 rounded-3xl overflow-hidden">
              <img
                src="/images/girl1.jpg"
                alt="Handmade jewelry"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 rounded-3xl overflow-hidden">
              <img
                src="/images/girl1.jpg"
                alt="Woven basket"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section className="py-16 px-6 border-y border-black/8 mt-20">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-0">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`text-center py-8 reveal reveal-delay-${(i % 3) + 1} ${
                i < 3 ? 'border-r border-black/8' : ''
              }`}
            >
              <p className="text-4xl md:text-5xl font-black text-black mb-1">{s.number}</p>
              <p className="text-[10px] font-black uppercase tracking-widest text-black/30">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── MISSION STATEMENT ── */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="reveal">
            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-black/30 mb-6">Our Mission</p>
            <blockquote className="text-3xl md:text-4xl font-black text-black leading-tight tracking-tight">
              &ldquo;To preserve Ethiopian craft traditions while creating sustainable income for women artisans — one handmade product at a time.&rdquo;
            </blockquote>
            <div className="mt-8 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-black/10">
                <img
                  src="/images/girl1.jpg"
                  alt="Helen"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-black text-black text-sm">Helen Tadesse</p>
                <p className="text-black/40 text-xs uppercase tracking-widest font-bold">Founder & CEO</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 reveal reveal-delay-2">
            <div className="bg-black rounded-3xl p-8 flex flex-col justify-between aspect-square">
              <p className="text-white/40 text-[10px] uppercase tracking-widest font-black">Founded</p>
              <p className="text-white text-6xl font-black">2022</p>
            </div>
            <div className="border border-black/10 rounded-3xl p-8 flex flex-col justify-between aspect-square">
              <p className="text-black/40 text-[10px] uppercase tracking-widest font-black">Headquartered</p>
              <p className="text-black text-2xl font-black leading-tight">Addis Ababa Ethiopia</p>
            </div>
            <div className="border border-black/10 rounded-3xl p-8 flex flex-col justify-between aspect-square">
              <p className="text-black/40 text-[10px] uppercase tracking-widest font-black">Craft Categories</p>
              <p className="text-black text-5xl font-black">10</p>
            </div>
            <div className="bg-black/5 rounded-3xl p-8 flex flex-col justify-between aspect-square">
              <p className="text-black/40 text-[10px] uppercase tracking-widest font-black">Verified Sellers</p>
              <p className="text-black text-5xl font-black">500<span className="text-2xl">+</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.5em] mb-4 reveal">
            What We Stand For
          </p>
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-16 reveal reveal-delay-1">
            Our Core Values
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 rounded-3xl overflow-hidden">
            {values.map((v, i) => (
              <div
                key={v.title}
                className={`bg-black p-10 md:p-12 group hover:bg-white/5 transition-colors reveal reveal-delay-${i + 1}`}
              >
                <p className="text-white/20 text-6xl font-black mb-8 leading-none">{v.number}</p>
                <v.icon size={28} className="text-white mb-6" />
                <h3 className="text-white text-2xl font-black mb-4">{v.title}</h3>
                <p className="text-white/40 font-light leading-relaxed text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-black/30 text-[10px] font-black uppercase tracking-[0.5em] mb-4 reveal">
            The People
          </p>
          <h2 className="text-4xl md:text-6xl font-black text-black tracking-tight mb-16 reveal reveal-delay-1">
            Meet Our Team
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((m, i) => (
              <div key={m.name} className={`reveal reveal-delay-${i + 1}`}>
                {/* image */}
                <div className="aspect-[3/4] rounded-3xl overflow-hidden mb-6 bg-black/5">
                  <img
                    src={m.image}
                    alt={m.name}
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
                  />
                </div>
                {/* info */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-black font-black text-xl">{m.name}</h3>
                    <p className="text-black/40 text-[10px] uppercase tracking-widest font-black mt-1">
                      {m.role}
                    </p>
                  </div>
                  <span className="text-black/20 font-black text-2xl">0{i + 1}</span>
                </div>
                <p className="text-black/50 text-sm font-light leading-relaxed mt-3">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CRAFT SHOWCASE STRIP ── */}
      <section className="py-8 px-6 border-y border-black/8 overflow-hidden">
        <div className="flex gap-6 animate-none">
          {[
            'Crochet', 'Gabi', 'Handmade Jewelry', 'Traditional Pottery',
            'Traditional Dress', 'Woven Baskets', 'Ethiopian Coffee Sets', 'Handmade Bags',
          ].map((cat) => (
            <Link
              key={cat}
              href={`/products?category=${encodeURIComponent(cat)}`}
              className="shrink-0 px-6 py-3 border border-black/10 rounded-full text-sm font-black text-black/50 hover:border-black hover:text-black transition-all whitespace-nowrap"
            >
              {cat}
            </Link>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="reveal">
              <p className="text-black/30 text-[10px] font-black uppercase tracking-[0.5em] mb-6">
                Ready to Join?
              </p>
              <h2 className="text-5xl md:text-7xl font-black text-black leading-[0.95] tracking-tighter mb-8">
                Be part of something
                <br />
                <span className="border-b-4 border-black">meaningful.</span>
              </h2>
              <p className="text-black/40 text-lg font-light leading-relaxed max-w-md mb-10">
                Whether you&apos;re an artisan ready to share your craft, or a buyer who values authenticity — YESUA is your home.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/register/seller"
                  className="group inline-flex items-center justify-center gap-3 bg-black text-white font-black px-8 py-4 rounded-2xl hover:bg-black/80 transition-all text-sm"
                >
                  Start Selling
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center gap-3 border border-black/20 text-black font-black px-8 py-4 rounded-2xl hover:border-black transition-all text-sm"
                >
                  Browse Products
                </Link>
              </div>
            </div>

            {/* right side: big quote card */}
            <div className="bg-black rounded-[2.5rem] p-12 reveal reveal-delay-2">
              <Quote size={32} className="text-white/20 mb-6" />
              <p className="text-white text-2xl font-black leading-tight mb-8">
                &ldquo;YESUA gave my Gabi weaving a global audience. I now sell to customers I&apos;ve never met — but they love what I make.&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 overflow-hidden">
                  <img
                    src="/images/girls1.jpg"
                    alt="Artisan"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-white font-black text-sm">Tigist Bekele</p>
                  <p className="text-white/40 text-[10px] uppercase tracking-widest font-black">
                    Gabi Weaver, Gondar
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HomeFooter />
    </main>
  );
};

export default AboutPage;