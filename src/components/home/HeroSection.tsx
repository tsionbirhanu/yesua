"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useCallback } from "react";

const TRANSITION_TEXTS = [
  {
    headline: "Every Piece Tells Her Story",
    subheadline: "Explore authentic handmade textiles and wearable art crafted by women artisans — empowering their dreams with every purchase."
  },
  {
    headline: "Empowering Local Ethiopian Artisans",
    subheadline: "We bridge the gap between traditional craft and the global market, bringing the finest handmade products to your doorstep."
  },
  {
    headline: "Support Sustainable Fashion",
    subheadline: "Join our community of conscious consumers supporting eco-friendly and ethically made traditional Ethiopian clothing."
  }
];

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);

  const nextSlide = useCallback(() => {
    setFade(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % TRANSITION_TEXTS.length);
      setFade(true);
    }, 500);
  }, []);

  const prevSlide = useCallback(() => {
    setFade(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev === 0 ? TRANSITION_TEXTS.length - 1 : prev - 1));
      setFade(true);
    }, 500);
  }, []);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/hero.jpg" 
          alt="Hero Background" 
          className="w-full h-full object-cover"
        />
        {/* Subtle light overlay to make text pop while keeping the background light */}
        <div className="absolute inset-0 bg-white/10" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className={`transition-all duration-700 ease-in-out transform ${fade ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6 font-serif">
            {TRANSITION_TEXTS[currentIndex].headline}
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto mb-10">
            {TRANSITION_TEXTS[currentIndex].subheadline}
          </p>

          {/* CTA Button */}
          <div className="flex justify-center">
            <Link
              href="/marketplace"
              className="inline-flex items-center justify-center bg-[#7d201d] text-white font-semibold px-10 py-4 rounded-full hover:bg-[#661a18] transition-all shadow-lg hover:scale-105 active:scale-95 text-lg">
              Start Now
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 p-2 text-gray-400 hover:text-gray-900 transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft size={48} strokeWidth={1} />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 p-2 text-gray-400 hover:text-gray-900 transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight size={48} strokeWidth={1} />
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {TRANSITION_TEXTS.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              if (index !== currentIndex) {
                setFade(false);
                setTimeout(() => {
                  setCurrentIndex(index);
                  setFade(true);
                }, 500);
              }
            }}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex ? "bg-gray-400 w-8" : "bg-gray-300 hover:bg-gray-400"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      <style>{`
        @font-face {
          font-family: 'serif';
          src: local('Times New Roman');
        }
      `}</style>
    </section>
  );
}
