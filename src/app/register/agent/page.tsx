"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Handshake, ArrowLeft, Loader2, Check, Upload } from 'lucide-react';
import Toast, { ToastType } from '@/components/ui/Toast';

const RegisterAgentPage = () => {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);
  
  const [docs, setDocs] = useState<{
    id_front: string | null;
    id_back: string | null;
    profile: string | null;
  }>({
    id_front: null,
    id_back: null,
    profile: null,
  });

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    password: '',
    confirm_password: '',
    phone: '',
    national_id: '',
    city: '',
    operating_area: '',
    bio: '',
  });

  const handleFileUpload = async (type: keyof typeof docs, file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const endpoint = type === 'profile' ? '/api/upload/profile-picture' : '/api/upload/national-id';
    
    try {
      const res = await fetch(endpoint, { method: 'POST', body: formData });
      const data = await res.json();
      if (res.ok) setDocs(prev => ({ ...prev, [type]: data.data.path }));
      else setToast({ message: data.error || "Upload failed", type: 'error' });
    } catch {
      setToast({ message: "Something went wrong during upload", type: 'error' });
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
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
          role: 'agent',
          national_id_front: docs.id_front,
          national_id_back: docs.id_back,
          profile_picture: docs.profile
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

  const allDocsUploaded = docs.id_front && docs.id_back && docs.profile;

  return (
    <div className="min-h-screen bg-[#FFF4E6] flex items-center justify-center p-6 py-20">
      <div className="max-w-2xl w-full bg-white rounded-[3rem] p-10 md:p-16 shadow-sm">
        <Link href="/register" className="inline-flex items-center gap-2 text-gray-400 hover:text-gray-900 transition-colors font-bold text-sm mb-10">
          <ArrowLeft size={16} />
          Back to selection
        </Link>

        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600">
              <Handshake size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-black text-[#1a2b4b] tracking-tighter leading-tight">Agent Account</h1>
              <p className="text-gray-400 font-medium">Manage and empower sellers</p>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-1">Step {step} of 2</span>
            <div className="flex gap-1.5">
              <div className={`h-1.5 rounded-full transition-all duration-300 ${step >= 1 ? 'bg-[#5f230c] w-8' : 'bg-gray-100 w-4'}`} />
              <div className={`h-1.5 rounded-full transition-all duration-300 ${step >= 2 ? 'bg-[#5f230c] w-8' : 'bg-gray-100 w-4'}`} />
            </div>
          </div>
        </div>

        {step === 1 ? (
          <div className="space-y-10 animate-in fade-in slide-in-from-right duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <p className="text-sm font-black text-gray-900 uppercase tracking-widest">National ID (Front)</p>
                <div className={`relative h-48 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center transition-all ${docs.id_front ? 'border-green-500 bg-green-50' : 'border-gray-100 bg-gray-50'}`}>
                  {docs.id_front ? (
                    <div className="text-center p-4">
                      <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white mx-auto mb-3 shadow-lg shadow-green-500/20">
                        <Check size={24} />
                      </div>
                      <p className="text-xs font-bold text-green-700">Uploaded Successfully</p>
                    </div>
                  ) : (
                    <>
                      <Upload size={32} className="text-gray-300 mb-3" />
                      <p className="text-xs font-bold text-gray-400">Click to upload photo</p>
                      <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" onChange={(e) => e.target.files?.[0] && handleFileUpload('id_front', e.target.files[0])} />
                    </>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-sm font-black text-gray-900 uppercase tracking-widest">National ID (Back)</p>
                <div className={`relative h-48 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center transition-all ${docs.id_back ? 'border-green-500 bg-green-50' : 'border-gray-100 bg-gray-50'}`}>
                  {docs.id_back ? (
                    <div className="text-center p-4">
                      <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white mx-auto mb-3 shadow-lg shadow-green-500/20">
                        <Check size={24} />
                      </div>
                      <p className="text-xs font-bold text-green-700">Uploaded Successfully</p>
                    </div>
                  ) : (
                    <>
                      <Upload size={32} className="text-gray-300 mb-3" />
                      <p className="text-xs font-bold text-gray-400">Click to upload photo</p>
                      <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" onChange={(e) => e.target.files?.[0] && handleFileUpload('id_back', e.target.files[0])} />
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-black text-gray-900 uppercase tracking-widest">Profile Picture</p>
              <div className="flex items-center gap-6 p-6 bg-gray-50 rounded-3xl border-2 border-gray-50">
                <div className="w-24 h-24 rounded-2xl bg-white flex items-center justify-center overflow-hidden border border-gray-100 shadow-sm relative group">
                  {docs.profile ? <img src={docs.profile} alt="Profile" className="w-full h-full object-cover" /> : <Handshake size={32} className="text-gray-200" />}
                </div>
                <div className="flex-1 space-y-2">
                  <p className="text-sm font-bold text-gray-700">Display photo for your profile</p>
                  <button className="relative text-sm font-black text-[#5f230c] hover:underline flex items-center gap-1.5">
                    {docs.profile ? 'Change Photo' : 'Upload Photo'}
                    <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" onChange={(e) => e.target.files?.[0] && handleFileUpload('profile', e.target.files[0])} />
                  </button>
                </div>
              </div>
            </div>

            <button onClick={() => setStep(2)} disabled={!allDocsUploaded} className="w-full h-16 bg-[#5f230c] text-white rounded-[1.25rem] font-black text-lg shadow-xl shadow-[#5f230c]/20 hover:bg-[#7a2e0f] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:grayscale">
              Continue to Step 2
            </button>
          </div>
        ) : (
          <form onSubmit={handleRegister} className="space-y-6 animate-in fade-in slide-in-from-right duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">Full Name</label>
                <input type="text" required className="w-full h-14 bg-gray-50 border-2 border-gray-50 rounded-2xl px-6 outline-none focus:border-[#5f230c] focus:bg-white transition-all font-medium text-sm" placeholder="e.g. Abebe Kebede" value={formData.full_name} onChange={(e) => setFormData({...formData, full_name: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">Email</label>
                <input type="email" required className="w-full h-14 bg-gray-50 border-2 border-gray-50 rounded-2xl px-6 outline-none focus:border-[#5f230c] focus:bg-white transition-all font-medium text-sm" placeholder="abebe@example.com" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">Phone</label>
                <input type="tel" required className="w-full h-14 bg-gray-50 border-2 border-gray-50 rounded-2xl px-6 outline-none focus:border-[#5f230c] focus:bg-white transition-all font-medium text-sm" placeholder="+251..." value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">National ID No.</label>
                <input type="text" required className="w-full h-14 bg-gray-50 border-2 border-gray-50 rounded-2xl px-6 outline-none focus:border-[#5f230c] focus:bg-white transition-all font-medium text-sm" placeholder="ID-1234567" value={formData.national_id} onChange={(e) => setFormData({...formData, national_id: e.target.value})} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">City</label>
                <input type="text" required className="w-full h-14 bg-gray-50 border-2 border-gray-50 rounded-2xl px-6 outline-none focus:border-[#5f230c] focus:bg-white transition-all font-medium text-sm" placeholder="e.g. Gondar" value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">Operating Area</label>
                <input type="text" required className="w-full h-14 bg-gray-50 border-2 border-gray-50 rounded-2xl px-6 outline-none focus:border-[#5f230c] focus:bg-white transition-all font-medium text-sm" placeholder="e.g. Northern Region" value={formData.operating_area} onChange={(e) => setFormData({...formData, operating_area: e.target.value})} />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">Bio / Motivation</label>
              <textarea required rows={3} className="w-full bg-gray-50 border-2 border-gray-50 rounded-2xl p-6 outline-none focus:border-[#5f230c] focus:bg-white transition-all font-medium text-sm resize-none" placeholder="Why do you want to be an agent?" value={formData.bio} onChange={(e) => setFormData({...formData, bio: e.target.value})} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-gray-100 pt-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">Password</label>
                <input type="password" required className="w-full h-14 bg-gray-50 border-2 border-gray-50 rounded-2xl px-6 outline-none focus:border-[#5f230c] focus:bg-white transition-all font-medium text-sm" placeholder="••••••••" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">Confirm</label>
                <input type="password" required className="w-full h-14 bg-gray-50 border-2 border-gray-50 rounded-2xl px-6 outline-none focus:border-[#5f230c] focus:bg-white transition-all font-medium text-sm" placeholder="••••••••" value={formData.confirm_password} onChange={(e) => setFormData({...formData, confirm_password: e.target.value})} />
              </div>
            </div>

            <div className="flex gap-4">
              <button type="button" onClick={() => setStep(1)} className="h-16 px-8 bg-gray-100 text-gray-500 rounded-2xl font-black text-sm hover:bg-gray-200">Back</button>
              <button type="submit" disabled={loading} className="flex-1 h-16 bg-[#5f230c] text-white rounded-2xl font-black text-lg shadow-xl shadow-[#5f230c]/20 hover:bg-[#7a2e0f] transition-all flex items-center justify-center gap-3 disabled:opacity-70">{loading ? <Loader2 className="animate-spin" size={24} /> : 'Complete Registration'}</button>
            </div>
          </form>
        )}
      </div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default RegisterAgentPage;

