"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ShoppingBag, ArrowLeft, Loader2 } from 'lucide-react';
import Toast, { ToastType } from '@/components/ui/Toast';

const RegisterBuyerPage = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    password: '',
    confirm_password: '',
    phone: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirm_password) {
      setToast({ message: "Passwords don't match", type: 'error' });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          role: 'buyer'
        })
      });

      const data = await res.json();
      if (!res.ok) {
        setToast({ message: data.error || "Registration failed", type: 'error' });
        return;
      }

      setToast({ message: "Account created! Please login.", type: 'success' });
      setTimeout(() => router.push('/login'), 2000);
    } catch {
      setToast({ message: "Something went wrong", type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF4E6] flex items-center justify-center p-6">
      <div className="max-w-xl w-full bg-white rounded-[3rem] p-10 md:p-16 shadow-sm">
        <Link href="/register" className="inline-flex items-center gap-2 text-gray-400 hover:text-gray-900 transition-colors font-bold text-sm mb-10">
          <ArrowLeft size={16} />
          Back to selection
        </Link>

        <div className="flex items-center gap-4 mb-10">
          <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
            <ShoppingBag size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-[#1a2b4b] tracking-tighter leading-tight">Buyer Account</h1>
            <p className="text-gray-400 font-medium">Join as a shopper</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-black text-gray-900 uppercase tracking-widest ml-1">Full Name</label>
            <input
              type="text"
              name="full_name"
              required
              className="w-full h-14 bg-gray-50 border-2 border-gray-50 rounded-2xl px-6 outline-none focus:border-[#5f230c] focus:bg-white transition-all font-medium"
              placeholder="e.g. Abebe Kebede"
              value={formData.full_name}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-black text-gray-900 uppercase tracking-widest ml-1">Email Address</label>
            <input
              type="email"
              name="email"
              required
              className="w-full h-14 bg-gray-50 border-2 border-gray-50 rounded-2xl px-6 outline-none focus:border-[#5f230c] focus:bg-white transition-all font-medium"
              placeholder="abebe@example.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-black text-gray-900 uppercase tracking-widest ml-1">Phone (Optional)</label>
            <input
              type="tel"
              name="phone"
              className="w-full h-14 bg-gray-50 border-2 border-gray-50 rounded-2xl px-6 outline-none focus:border-[#5f230c] focus:bg-white transition-all font-medium"
              placeholder="+251..."
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-black text-gray-900 uppercase tracking-widest ml-1">Password</label>
              <input
                type="password"
                name="password"
                required
                className="w-full h-14 bg-gray-50 border-2 border-gray-50 rounded-2xl px-6 outline-none focus:border-[#5f230c] focus:bg-white transition-all font-medium"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-black text-gray-900 uppercase tracking-widest ml-1">Confirm</label>
              <input
                type="password"
                name="confirm_password"
                required
                className="w-full h-14 bg-gray-50 border-2 border-gray-50 rounded-2xl px-6 outline-none focus:border-[#5f230c] focus:bg-white transition-all font-medium"
                placeholder="••••••••"
                value={formData.confirm_password}
                onChange={handleChange}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-16 bg-[#5f230c] text-white rounded-[1.25rem] font-black text-lg shadow-xl shadow-[#5f230c]/20 hover:bg-[#7a2e0f] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:hover:scale-100"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={24} />
                Creating Account...
              </>
            ) : (
              'Create Account'
            )}
          </button>
        </form>

        <p className="mt-10 text-center text-gray-500 font-bold">
          Already have an account?{" "}
          <Link href="/login" className="text-[#5f230c] hover:underline">
            Login
          </Link>
        </p>
      </div>

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  );
};

export default RegisterBuyerPage;

