"use client";

import React, { FormEvent, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Users, ShoppingBag, BarChart3, Settings, 
  Search, Bell, Plus, Camera, Phone, 
  MessageSquare, CheckCircle2, MapPin, Loader2
} from 'lucide-react';

type CreatorForm = {
  full_name: string;
  email: string;
  password: string;
  national_id: string;
  phone: string;
  location: string;
  bio: string;
  shop_name: string;
  shop_description: string;
  years_of_experience: number;
};

type CurrentUser = {
  full_name?: string;
  email?: string;
  role?: string;
};

const initialForm: CreatorForm = {
  full_name: '',
  email: '',
  password: '',
  national_id: '',
  phone: '',
  location: '',
  bio: '',
  shop_name: '',
  shop_description: '',
  years_of_experience: 0,
};

const ManageCreators = () => {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [form, setForm] = useState<CreatorForm>(initialForm);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string>('');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (!token) return;

    fetch('/api/auth/me', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data?.success && data?.data) {
          setCurrentUser(data.data);
        }
      })
      .catch(() => {});
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'years_of_experience' ? Number(value || 0) : value,
    }));
  };

  const uploadProfilePicture = async (token: string) => {
    if (!photoFile) return '';

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', photoFile);

      const res = await fetch('/api/upload/profile-picture', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || 'Failed to upload profile picture');
      }

      return data?.data?.url as string;
    } finally {
      setUploading(false);
    }
  };

  const clearForm = () => {
    setForm(initialForm);
    setPhotoFile(null);
    setPhotoPreview('');
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const token = localStorage.getItem('access_token');
    if (!token) {
      setError('Please login as admin first.');
      return;
    }

    setSaving(true);

    try {
      let profilePicture = '';
      if (photoFile) {
        profilePicture = await uploadProfilePicture(token);
      }

      const payload = {
        ...form,
        profile_picture: profilePicture || undefined,
      };

      const res = await fetch('/api/admin/creators', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || 'Failed to save creator');
      }

      setSuccess('Creator profile saved successfully. Redirecting to Seller Dashboard...');
      setForm(initialForm);
      setPhotoFile(null);
      setPhotoPreview('');
      setTimeout(() => {
        router.push('/ManageCreators/seller-dashboard');
      }, 700);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong';
      setError(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDF8F3] flex font-sans">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-transparent p-6 space-y-8 hidden lg:block">
        
        {/* EXACT LOGO FROM SCREENSHOT */}
        <div className="flex flex-col items-center w-fit mb-10 ml-2">
          <div className="w-10 h-10 mb-1">
             <img 
               src="https://raw.githubusercontent.com/Lucide-Icons/lucide/main/icons/layers.svg" 
               className="w-full h-full text-[#D4A017]" 
               alt="Logo Icon" 
               style={{ filter: 'invert(68%) sepia(58%) saturate(452%) hue-rotate(11deg) brightness(92%) contrast(89%)' }}
             />
          </div>
          <span className="text-[#2D333D] font-serif font-bold text-[13px] tracking-tighter">የሷ</span>
        </div>

        <nav className="space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-[#5C2D18] text-white rounded-xl font-medium shadow-lg shadow-orange-900/20">
            <Users size={20} /> Creators
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-white/50 rounded-xl transition-colors">
            <ShoppingBag size={20} /> Orders
          </button>
          <Link href="/ManageCreators/seller-dashboard" className="w-full flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-white/50 rounded-xl transition-colors">
            <BarChart3 size={20} /> Seller Dashboard
          </Link>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-white/50 rounded-xl transition-colors">
            <Settings size={20} /> Settings
          </button>
        </nav>

        <div className="mt-20 bg-[#FDEEE7] p-5 rounded-2xl space-y-4">
          <h3 className="text-[10px] font-bold text-[#5C2D18] uppercase tracking-widest">Your Impact</h3>
          <div className="flex justify-between items-center text-xs text-gray-600">
            <span>Women Assisted</span>
            <span className="font-bold text-gray-800">124</span>
          </div>
          <div className="flex justify-between items-center text-xs text-gray-600">
            <span>Active Listings</span>
            <span className="font-bold text-gray-800">482</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8">
        
        {/* EXACT HEADER FROM SCREENSHOT (image_5eda02.png) */}
        <header className="flex justify-between items-center bg-white rounded-2xl px-6 py-4 mb-10 shadow-sm border border-gray-50">
          <div className="relative flex-1 max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search creators or products..." 
              className="w-full pl-12 pr-4 py-3 bg-[#F0F4F8] rounded-xl text-sm border-none focus:ring-0 placeholder:text-gray-500 transition-all"
            />
          </div>
          
          <div className="flex items-center gap-8 ml-8">
            <div className="relative">
              <Bell className="text-gray-700 cursor-pointer" size={22} />
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-[#5C2D18] rounded-full border-2 border-white"></span>
            </div>
            
            <div className="h-10 w-px bg-gray-200"></div> {/* Vertical Divider */}

            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-[14px] font-bold text-gray-800 leading-tight">{currentUser?.full_name || 'User'}</p>
                <p className="text-[11px] text-gray-500 font-medium">{currentUser?.email || 'No email'}</p>
              </div>
              <div className="w-11 h-11 rounded-full bg-[#5E6B6B] border border-gray-100 shadow-sm flex items-center justify-center overflow-hidden">
                 {/* This matches the dark grey circle in the screenshot */}
              </div>
            </div>
          </div>
        </header>

        {/* Title and Action Button */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-serif font-bold text-[#2D333D]">Manage Creators</h1>
            <p className="text-sm text-gray-500 mt-1">Onboard and support women listing their local products.</p>
          </div>
          <Link href="/ManageCreators/new" className="flex items-center gap-2 px-6 py-3 bg-[#5C2D18] text-white rounded-xl font-bold text-sm shadow-lg shadow-orange-900/20 hover:bg-[#4a2413] transition-all">
            <Plus size={18} /> Upload Product
          </Link>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* LEFT/CENTER COLUMN: Form */}
          <form onSubmit={handleSubmit} className="xl:col-span-2 bg-white rounded-4xl p-6 md:p-10 shadow-sm border border-gray-50">
            <div className="flex items-center gap-2 mb-8">
              <div className="p-1 bg-[#FDEEE7] rounded-full text-[#5C2D18] shadow-sm"><Plus size={14} strokeWidth={3} /></div>
              <h2 className="font-serif font-bold text-xl text-gray-800">Create New Creator Profile</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Form Side 1 */}
              <div className="space-y-5">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Creator Name</label>
                  <input name="full_name" value={form.full_name} onChange={handleChange} type="text" placeholder="e.g. Maria Silva" className="w-full p-4 border border-gray-100 rounded-xl bg-gray-50/30 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#5C2D18]" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Email</label>
                    <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="creator@example.com" className="w-full p-4 border border-gray-100 rounded-xl bg-gray-50/30 focus:bg-white focus:outline-none" required />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Password</label>
                    <input name="password" value={form.password} onChange={handleChange} type="password" minLength={8} placeholder="At least 8 characters" className="w-full p-4 border border-gray-100 rounded-xl bg-gray-50/30 focus:bg-white focus:outline-none" required />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Phone Number</label>
                    <input name="phone" value={form.phone} onChange={handleChange} type="text" placeholder="+251...." className="w-full p-4 border border-gray-100 rounded-xl bg-gray-50/30 focus:bg-white focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Location</label>
                    <input name="location" value={form.location} onChange={handleChange} type="text" placeholder="District/City" className="w-full p-4 border border-gray-100 rounded-xl bg-gray-50/30 focus:bg-white focus:outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">National ID</label>
                  <input name="national_id" value={form.national_id} onChange={handleChange} type="text" placeholder="ID number" className="w-full p-4 border border-gray-100 rounded-xl bg-gray-50/30 focus:bg-white focus:outline-none" required />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Creator Bio</label>
                  <textarea name="bio" value={form.bio} onChange={handleChange} rows={3} placeholder="Short creator bio..." className="w-full p-4 border border-gray-100 rounded-xl bg-gray-50/30 focus:bg-white focus:outline-none resize-none" />
                </div>
              </div>

              {/* Form Side 2 (Photo Upload) */}
              <div className="space-y-5">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Shop Name</label>
                  <input name="shop_name" value={form.shop_name} onChange={handleChange} type="text" placeholder="e.g. Handmade by Maria" className="w-full p-4 border border-gray-100 rounded-xl bg-gray-50/30 focus:bg-white focus:outline-none" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Shop Description</label>
                  <textarea name="shop_description" value={form.shop_description} onChange={handleChange} rows={3} placeholder="What does this creator sell?" className="w-full p-4 border border-gray-100 rounded-xl bg-gray-50/30 focus:bg-white focus:outline-none resize-none" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Years of Experience</label>
                  <input name="years_of_experience" value={form.years_of_experience} onChange={handleChange} type="number" min={0} className="w-full p-4 border border-gray-100 rounded-xl bg-gray-50/30 focus:bg-white focus:outline-none" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Profile Photo</label>
                  <div className="border-2 border-dashed border-blue-100 rounded-2xl p-10 flex flex-col items-center justify-center bg-blue-50/10 transition-all group">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/jpg,image/webp"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0] ?? null;
                        setPhotoFile(file);
                        setPhotoPreview(file ? URL.createObjectURL(file) : '');
                      }}
                    />
                    <button type="button" onClick={() => fileInputRef.current?.click()} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#5C2D18] text-white font-semibold hover:bg-[#4a2413]">
                      <Camera size={16} /> Upload Image
                    </button>
                    <p className="text-xs font-bold text-gray-800 mt-3">PNG, JPG, JPEG, WEBP</p>
                    <p className="text-[10px] text-gray-400 mt-1 italic">Maximum 3MB</p>

                    {photoFile ? (
                      <p className="text-xs text-gray-600 mt-2">Selected: {photoFile.name}</p>
                    ) : null}

                    {photoPreview ? (
                      <img src={photoPreview} alt="Profile preview" className="w-16 h-16 rounded-full object-cover mt-4 border border-gray-100" />
                    ) : null}
                  </div>
                </div>
              </div>
            </div>

            {error ? (
              <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg mt-6">{error}</p>
            ) : null}

            {success ? (
              <p className="text-sm text-green-700 bg-green-50 px-3 py-2 rounded-lg mt-6">{success}</p>
            ) : null}

            <div className="flex justify-end gap-6 items-center mt-12">
              <button type="button" onClick={clearForm} className="text-sm font-bold text-gray-400 hover:text-gray-600 transition-colors">Clear Form</button>
              <button type="submit" disabled={saving || uploading} className="px-10 py-4 bg-[#5C2D18] text-white rounded-xl font-bold text-sm shadow-xl shadow-[#5C2D18]/20 hover:bg-[#4a2413] disabled:opacity-70 inline-flex items-center gap-2">
                {saving || uploading ? <Loader2 className="animate-spin" size={16} /> : null}
                {saving || uploading ? 'Saving...' : 'Save & Publish'}
              </button>
            </div>
          </form>

          {/* RIGHT COLUMN: Notifications & Map */}
          <div className="space-y-8">
            {/* Pending Orders Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-[#5C2D18] font-bold text-xl">!</span>
                <h3 className="font-bold text-[#2D333D]">Pending Order Notifications</h3>
              </div>
              
              <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-50 space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="w-12 h-12 bg-[#FDEEE7] rounded-full flex items-center justify-center text-[#5C2D18] shrink-0">
                    <ShoppingBag size={20} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-[13px] font-bold text-gray-800 leading-tight">Ceramic Vase (Set of 2)</h4>
                    <p className="text-[10px] text-gray-400 mt-0.5">Creator: Elena Rose • Order #8821</p>
                  </div>
                  <span className="text-[8px] font-extrabold bg-[#FEF9C3] text-[#854D0E] px-2 py-1 rounded-full uppercase tracking-tighter">Awaiting Notification</span>
                </div>
                <div className="flex gap-2">
                   <button className="p-2.5 bg-blue-50 text-blue-500 rounded-xl hover:bg-blue-100"><Phone size={14} /></button>
                   <button className="p-2.5 bg-green-50 text-green-500 rounded-xl hover:bg-green-100"><MessageSquare size={14} /></button>
                   <button className="p-2.5 bg-orange-50 text-orange-500 rounded-xl hover:bg-orange-100"><CheckCircle2 size={14} /></button>
                </div>
              </div>
            </div>

            {/* Density Map Section */}
            <div className="bg-white p-6 rounded-4xl shadow-sm border border-gray-50 space-y-4">
              <div className="flex items-center gap-2">
                <MapPin className="text-[#5C2D18]" size={18} />
                <h3 className="font-bold text-[#2D333D]">Creator Density</h3>
              </div>
              <div className="aspect-square bg-[#EEF2FF] rounded-3xl overflow-hidden relative border border-gray-50">
                 <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-4 py-2 rounded-full shadow-2xl flex items-center gap-2 border border-gray-100">
                   <div className="w-2.5 h-2.5 bg-[#5C2D18] rounded-full animate-pulse"></div>
                   <span className="text-[11px] font-bold text-gray-800 whitespace-nowrap">12 Nearby Creators</span>
                 </div>
              </div>
              <p className="text-[11px] text-gray-400 italic text-center leading-relaxed">
                Most creators are concentrated in the Eastern District. Plan your next visit for Thursday.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ManageCreators;