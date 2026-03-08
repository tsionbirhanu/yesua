"use client";

import React, { useEffect } from 'react';
import Navbar from '@/components/home/Navbar';
import HomeFooter from '@/components/home/Footer';
import { ShieldCheck, Zap, Users, Award } from 'lucide-react';

const AboutPage = () => {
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

  return (
    <>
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
      <section className="relative h-[60vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
          <div className="absolute inset-0 z-0 bg-[#f4f1ee]">
            <img 
              src="/images/about.png" 
              alt="Artisan Background" 
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute bottom-0 w-full h-8 bg-[url('/images/pattern-border.png')] bg-repeat-x" />
          </div>

          <div className="relative z-10 max-w-4xl">
            <h1 className="text-5xl md:text-6xl font-serif text-gray-900 mb-6">
              Empowering Through Craft
            </h1>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed">
              Connecting local women artisans to the global marketplace, turning 
              traditional skills into sustainable livelihoods.
            </p>
          </div>
        </section>

        {/* ── Mission Section ── */}
        <section className="max-w-7xl mx-auto px-6 py-24 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <span className="text-[#5f230c] text-xs font-bold tracking-widest uppercase">The Heart of Our Work</span>
                <h2 className="text-4xl font-serif text-gray-900 mt-4 leading-tight">
                  Bridging the Gap Between <br /> Tradition & Modernity
                </h2>
              </div>
              
              <p className="text-gray-600 leading-relaxed">
                We saw a profound gap: talented offline artisans with incredible skills 
                but no access to the modern economy. Yesua was born to bridge this gap, 
                transforming craftsmanship into consistent income and dignity.
              </p>

              <div className="bg-[#fdf8f6] p-8 rounded-2xl border-l-4 border-[#5f230c]">
                <h3 className="text-[#5f230c] font-bold mb-2 font-sans">Our Mission</h3>
                <p className="text-gray-700 italic">
                  "To provide economic empowerment and global market access for local 
                  creators by leveraging community-driven logistics and digital inclusion."
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10 border-12 border-[#fde68a] rounded-sm aspect-square overflow-hidden shadow-2xl">
                <img 
                  src="/images/about1.png" 
                  alt="Artisan Crafting" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 z-20 bg-[#5f230c] text-white p-6 rounded-xl shadow-xl">
                <p className="text-3xl font-bold">500+</p>
                <p className="text-xs uppercase tracking-tighter opacity-80">Artisans Empowered</p>
              </div>
            </div>
          </div>
        </section>

          {/* ── Values Section ── */}
        <section className="bg-white py-24 text-center">
          <h2 className="text-4xl font-serif text-gray-900 mb-16 relative inline-block">
            Our Core Values
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-1 bg-[#5f230c]" />
          </h2>
          

          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Users />, title: "Community", desc: "Building supportive networks that uplift every member and preserve local heritage." },
              { icon: <ShieldCheck />, title: "Integrity", desc: "Transparent operations ensuring fair wages and ethical production procedures." },
              { icon: <Zap />, title: "Empowerment", desc: "Providing tools and platforms for women to lead their own economic destinies." },
              { icon: <Award />, title: "Excellence", desc: "Curating high-quality, handcrafted pieces that compete on a global stage." },
            ].map((val, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="text-[#5f230c] mb-6 flex justify-center">{val.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 font-sans">{val.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </section>

          {/* ── Social Impact Section ── */}
        <section className="max-w-7xl mx-auto px-6 py-24 lg:px-8 border-t border-gray-100 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
               <div className="rounded-[40px] overflow-hidden aspect-video shadow-lg">
                  <img src="/images/about3.png" alt="Community Impact" className="w-full h-full object-cover" />
               </div>
               <div className="absolute -top-4 -right-4 bg-[#5f230c] p-4 rounded-2xl text-white">
                  <Users size={24} />
               </div>
            </div>

            <div className="order-1 lg:order-2 space-y-6">
              <span className="text-[#5f230c] text-xs font-bold tracking-widest uppercase">Our Social Impact</span>
              <h2 className="text-4xl font-serif text-gray-900 leading-tight">
                Building Communities & <br /> Digital Literacy
              </h2>
              <p className="text-gray-600 leading-relaxed">
                We believe that technology should empower, not exclude. Yesua actively 
                collaborates with local women's associations to foster strong, supportive communities.
              </p>
              <div className="flex items-center gap-4 pt-4">
                 <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white" />
                    <div className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white" />
                    <div className="w-8 h-8 rounded-full bg-gray-400 border-2 border-white" />
                 </div>
                 <span className="text-sm text-gray-500 font-medium">Partnered with 20+ Regional Associations</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <HomeFooter />
    </>
  );
};

export default AboutPage;
