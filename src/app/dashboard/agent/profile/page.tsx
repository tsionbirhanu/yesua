"use client";

import React, { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";
import {
  User,
  Phone,
  MapPin,
  Loader2,
  Save,
  Camera,
  ShieldCheck,
  Handshake,
  Globe,
} from "lucide-react";
import Toast, { ToastType } from "@/components/ui/Toast";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

const AgentProfilePage = () => {
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [toast, setToast] = useState<{
    message: string;
    type: ToastType;
  } | null>(null);

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    location: "",
    operating_area: "",
    bio: "",
  });

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      setFetching(false);
      return;
    }
    fetch("/api/auth/me", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((d) => {
        if (d.data) {
          setFormData({
            full_name: d.data.full_name ?? "",
            email: d.data.email ?? "",
            phone: d.data.phone ?? "",
            location: d.data.profile?.location ?? "",
            operating_area: d.data.profile?.operating_area ?? "",
            bio: d.data.profile?.bio ?? "",
          });
        }
      })
      .catch(console.error)
      .finally(() => setFetching(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const token = localStorage.getItem("access_token");
    const res = await fetch("/api/auth/me", {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        full_name: formData.full_name,
        phone: formData.phone,
        bio: formData.bio,
        location: formData.location,
        operating_area: formData.operating_area,
      }),
    });
    const data = await res.json();
    setLoading(false);
    if (res.ok) {
      setToast({ message: "Profile updated successfully", type: "success" });
    } else {
      setToast({ message: data.error ?? "Update failed", type: "error" });
    }
  };

  if (fetching)
    return (
      <DashboardLayout allowedRoles={["agent"]}>
        <div className="py-20">
          <LoadingSpinner />
        </div>
      </DashboardLayout>
    );

  return (
    <DashboardLayout allowedRoles={["agent"]}>
      <PageHeader
        title="Agent Profile"
        subtitle="Manage your personal details and specify your areas of operation."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <h3 className="text-xl font-black text-gray-900 mb-10 tracking-tight flex items-center gap-3">
              <div className="p-2.5 bg-purple-50 text-purple-600 rounded-xl">
                <Handshake size={20} />
              </div>
              Agent Identity & Reach
            </h3>

            <form onSubmit={handleSave} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="w-full h-14 px-6 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:border-[#5f230c] focus:bg-white transition-all font-bold text-sm"
                    value={formData.full_name}
                    onChange={(e) =>
                      setFormData({ ...formData, full_name: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="w-full h-14 px-6 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:border-[#5f230c] focus:bg-white transition-all font-bold text-sm"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">
                    Primary City
                  </label>
                  <div className="relative">
                    <MapPin
                      className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300"
                      size={18}
                    />
                    <input
                      type="text"
                      className="w-full h-14 pl-14 pr-6 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:border-[#5f230c] focus:bg-white transition-all font-bold text-sm"
                      value={formData.location}
                      onChange={(e) =>
                        setFormData({ ...formData, location: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">
                    Operating Area
                  </label>
                  <div className="relative">
                    <Globe
                      className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300"
                      size={18}
                    />
                    <input
                      type="text"
                      className="w-full h-14 pl-14 pr-6 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:border-[#5f230c] focus:bg-white transition-all font-bold text-sm"
                      value={formData.operating_area}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          operating_area: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">
                  Agent Bio / Mission
                </label>
                <textarea
                  rows={4}
                  className="w-full bg-gray-50 border-2 border-transparent rounded-[2rem] p-8 outline-none focus:border-[#5f230c] focus:bg-white transition-all font-bold text-sm resize-none"
                  value={formData.bio}
                  onChange={(e) =>
                    setFormData({ ...formData, bio: e.target.value })
                  }
                />
              </div>

              <div className="flex justify-end pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-[#5f230c] text-white font-black px-10 py-4 rounded-[1.25rem] hover:bg-[#7a2e0f] hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-[#5f230c]/20 flex items-center gap-3 disabled:opacity-70">
                  {loading ? (
                    <Loader2 className="animate-spin" size={20} />
                  ) : (
                    <Save size={20} />
                  )}
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm text-center">
            <div className="relative inline-block mb-8 group">
              <div className="w-40 h-40 rounded-[3rem] overflow-hidden border-4 border-gray-50 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400"
                  alt="Avatar"
                  className="w-full h-full object-cover"
                />
              </div>
              <button className="absolute -bottom-2 -right-2 w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-gray-400 shadow-xl hover:bg-[#5f230c] hover:text-white transition-all transform hover:scale-110 active:scale-90 border-4 border-white">
                <Camera size={20} />
              </button>
            </div>
            <div className="space-y-1">
              <h4 className="text-2xl font-black text-gray-900 tracking-tight leading-tight">
                {formData.full_name}
              </h4>
              <p className="text-sm text-gray-400 font-bold italic">
                Member since 2024
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-1.5 px-4 py-1.5 bg-purple-50 text-purple-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-purple-100">
              <ShieldCheck size={12} />
              Certified Agent
            </div>
          </div>

          <div className="bg-[#1a2b4b] p-8 rounded-[2.5rem] text-white space-y-6 shadow-xl shadow-blue-900/10">
            <h4 className="font-black tracking-tight flex items-center gap-2">
              <ShieldCheck size={18} className="text-blue-400" />
              Agent Statistics
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                <p className="text-[10px] font-black uppercase text-blue-400 mb-1">
                  Sellers
                </p>
                <p className="text-2xl font-black italic">5</p>
              </div>
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                <p className="text-[10px] font-black uppercase text-blue-400 mb-1">
                  Comm. Rate
                </p>
                <p className="text-2xl font-black italic">10%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </DashboardLayout>
  );
};

export default AgentProfilePage;
