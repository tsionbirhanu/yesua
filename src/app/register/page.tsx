"use client";

import React from 'react';
import Link from 'next/link';
import { ShoppingBag, Store, Handshake, ChevronRight } from 'lucide-react';

const RegisterPage = () => {
  const roles = [
    {
      id: 'buyer',
      title: 'I want to shop',
      desc: 'Discover unique handmade products from Ethiopian artisans.',
      icon: ShoppingBag,
      href: '/register/buyer'
    },
    {
      id: 'seller',
      title: 'I want to sell products',
      desc: 'Showcase your craft and grow your business on our platform.',
      icon: Store,
      href: '/register/seller'
    },
    {
      id: 'agent',
      title: 'I want to be a support seller',
      desc: 'Help community list products and manage their online shops.',
      icon: Handshake,
      href: '/register/agent'
    }
  ];

  return (
    /* Background updated to #FFF4E6 to match Login page */
    <div className="min-h-screen bg-[#FFF4E6] flex items-center justify-center p-6 font-sans">
      <div className="max-w-5xl w-full bg-white rounded-[3rem] p-10 md:p-20 shadow-sm">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif text-slate-900 mb-4">
            Join <span className="text-primary">YESUA</span>
          </h1>
          <p className="text-slate-500 text-lg font-normal">
            Choose how you want to use the platform to get started.
          </p>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {roles.map((role) => (
            <Link 
              key={role.id} 
              href={role.href}
              className="group flex flex-col items-center text-center p-8 rounded-3xl border-2 border-slate-50 transition-all duration-300 hover:border-primary hover:-translate-y-2 hover:shadow-2xl hover:shadow-(--primary)/10"
            >
              {/* Icon Container */}
              <div 
                className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 duration-300 bg-(--primary)/5 text-primary"
              >
                <role.icon size={40} strokeWidth={1.5} />
              </div>

              {/* Card Title */}
              <h3 className="text-xl font-serif text-slate-900 mb-3 leading-tight">
                {role.title}
              </h3>
              
              {/* Card Desc */}
              <p className="text-gray-500 text-sm font-normal leading-relaxed mb-6">
                {role.desc}
              </p>

              {/* Bottom Circle Indicator */}
              <div 
                className="mt-auto w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 transition-all duration-300 group-hover:bg-primary group-hover:text-white"
              >
                <ChevronRight size={20} />
              </div>
            </Link>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center">
          <p className="text-slate-500 font-normal">
            Already have an account?{" "}
            <Link 
              href="/login" 
              className="text-[#8B4513] font-semibold hover:underline transition-colors decoration-2 underline-offset-4"
            >
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;