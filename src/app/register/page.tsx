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
      color: 'bg-blue-50 text-blue-600',
      href: '/register/buyer'
    },
    {
      id: 'seller',
      title: 'I want to sell products',
      desc: 'Showcase your craft and grow your business on our platform.',
      icon: Store,
      color: 'bg-amber-50 text-amber-600',
      href: '/register/seller'
    },
    {
      id: 'agent',
      title: 'I want to manage sellers',
      desc: 'Help local artisans list products and manage their online shops.',
      icon: Handshake,
      color: 'bg-purple-50 text-purple-600',
      href: '/register/agent'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FFF4E6] flex items-center justify-center p-6">
      <div className="max-w-4xl w-full bg-white rounded-[3rem] p-10 md:p-20 shadow-sm">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-black text-[#1a2b4b] tracking-tighter mb-4">
            Join YESUA
          </h1>
          <p className="text-gray-500 text-xl font-medium">
            Choose how you want to use the platform to get started.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {roles.map((role) => (
            <Link 
              key={role.id} 
              href={role.href}
              className="group flex flex-col items-center text-center p-8 rounded-3xl border-2 border-gray-50 hover:border-[#5f230c] hover:shadow-2xl hover:shadow-[#5f230c]/10 transition-all duration-300"
            >
              <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-6 ${role.color} transition-transform group-hover:scale-110 duration-300`}>
                <role.icon size={40} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-3 leading-tight">{role.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">{role.desc}</p>
              <div className="mt-auto w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-[#5f230c] group-hover:text-white transition-all duration-300">
                <ChevronRight size={20} />
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <p className="text-gray-500 font-bold">
            Already have an account?{" "}
            <Link href="/login" className="text-[#5f230c] hover:underline">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
