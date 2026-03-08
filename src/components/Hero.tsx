"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const slides = [
  {
    image: "/images/hero2.jpg",
    eyebrow: "Empowering Local Artisans",
    heading: (
      <>
        Turn Handmade
        <br />
        Skills Into Income
      </>
    ),
    sub: "Discover beautiful handmade products and support talented women creators in Ethiopia and beyond. We bridge the gap between traditional craft and the global market.",
  },
  {
    image: "/images/img1.png",
    eyebrow: "Shop Authentic Ethiopian Craft",
    heading: (
      <>
        Wear the Story
        <br />
        Behind Every Stitch
      </>
    ),
    sub: "Every product on YESUA carries the warmth of hand-crafted tradition. Shop directly from verified artisans and own a piece of cultural heritage.",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      // fade out
      setVisible(false);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % slides.length);
        setVisible(true);
      }, 600);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const slide = slides[current];

  return (
    <section className="relative w-full min-h-[580px] flex items-end pb-16 overflow-hidden">
      {/* Background images — crossfade */}
      {slides.map((s, i) => (
        <img
          key={s.image}
          src={s.image}
          alt="Artisan"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

      {/* Content */}
      <div
        className={`relative z-10 max-w-5xl mx-auto px-6 w-full transition-all duration-500 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
        }`}>
        <p className="text-[#F4A44A] text-xs font-semibold uppercase tracking-widest mb-3">
          {slide.eyebrow}
        </p>
        <h1 className="text-white text-4xl md:text-5xl font-bold leading-tight mb-4 max-w-lg font-serif">
          {slide.heading}
        </h1>
        <p className="text-white/80 text-sm leading-relaxed mb-7 max-w-sm">
          {slide.sub}
        </p>

        <div className="flex items-center gap-3 flex-wrap mb-8">
          <Link href="/register">
            <Button className="bg-[#5D2A12] hover:bg-[#4A210E] text-white rounded-full px-6 h-10 text-sm font-medium">
              Start Selling
            </Button>
          </Link>
          <Link href="/marketplace">
            <Button
              variant="outline"
              className="border-white/60 text-white hover:bg-white/10 rounded-full px-6 h-10 text-sm font-medium bg-transparent">
              Explore Products
            </Button>
          </Link>
        </div>

        {/* Slide indicators */}
        <div className="flex items-center gap-2 mb-6">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setVisible(false);
                setTimeout(() => {
                  setCurrent(i);
                  setVisible(true);
                }, 600);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current ? "w-8 bg-[#F4A44A]" : "w-3 bg-white/40"
              }`}
            />
          ))}
        </div>

        {/* Social proof */}
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {["bg-amber-400", "bg-rose-400", "bg-[#5D2A12]"].map((color, i) => (
              <div
                key={i}
                className={`w-8 h-8 rounded-full border-2 border-white ${color} flex items-center justify-center text-white text-xs font-bold`}>
                {i === 2 ? "+5k" : ""}
              </div>
            ))}
          </div>
          <p className="text-white/80 text-xs">
            Joined by <span className="font-semibold text-white">5,000+</span>{" "}
            women creators this month
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
