"use client";

import React, { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";
import { User, Phone, Mail, Lock, Shield, Loader2, Save } from "lucide-react";
import Toast, { ToastType } from "@/components/ui/Toast";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

const BuyerProfilePage = () => {
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [toast, setToast] = useState<{
    message: string;
    type: ToastType;
  } | null>(null);
  const [user, setUser] = useState<any>(null);
  const [formData, setFormData] = useState({
    full_name: "",
    phone: "",
    email: "",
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
          setUser(d.data);
          setFormData({
            full_name: d.data.full_name ?? "",
            phone: d.data.phone ?? "",
            email: d.data.email ?? "",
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
      <DashboardLayout allowedRoles={["buyer"]}>
        <div className="py-20">
          <LoadingSpinner />
        </div>
      </DashboardLayout>
    );

  return (
    <DashboardLayout allowedRoles={["buyer"]}>
      <PageHeader
        title="My Profile"
        subtitle="Manage your personal information and account security."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Profile Form */}
        <div className="lg:col-span-2 space-y-10">
          <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <h3 className="text-xl font-black text-gray-900 mb-10 tracking-tight flex items-center gap-3">
              <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                <User size={20} />
              </div>
              Account Information
            </h3>

            <form onSubmit={handleSave} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <User
                      className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300"
                      size={18}
                    />
                    <input
                      type="text"
                      className="w-full h-14 pl-14 pr-6 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:border-[#5f230c] focus:bg-white transition-all font-bold text-sm"
                      value={formData.full_name}
                      onChange={(e) =>
                        setFormData({ ...formData, full_name: e.target.value })
                      }
                      placeholder="Your full name"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone
                      className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300"
                      size={18}
                    />
                    <input
                      type="tel"
                      className="w-full h-14 pl-14 pr-6 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:border-[#5f230c] focus:bg-white transition-all font-bold text-sm"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="Your phone number"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1 text-gray-400">
                  Email Address (Cannot be changed)
                </label>
                <div className="relative opacity-60">
                  <Mail
                    className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300"
                    size={18}
                  />
                  <input
                    type="email"
                    disabled
                    className="w-full h-14 pl-14 pr-6 bg-gray-100 border-2 border-transparent rounded-2xl font-bold text-sm cursor-not-allowed"
                    value={formData.email}
                  />
                </div>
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
                  Save Changes
                </button>
              </div>
            </form>
          </div>

          <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <h3 className="text-xl font-black text-gray-900 mb-10 tracking-tight flex items-center gap-3">
              <div className="p-2.5 bg-red-50 text-red-600 rounded-xl">
                <Lock size={20} />
              </div>
              Account Security
            </h3>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-8 bg-gray-50 rounded-[2rem] border border-gray-100">
              <div className="space-y-1 text-center md:text-left">
                <p className="font-black text-gray-900 leading-tight">
                  Change Password
                </p>
                <p className="text-sm text-gray-400 font-medium">
                  Update your password to keep your account secure.
                </p>
              </div>
              <button
                onClick={() =>
                  setToast({
                    message: "Password reset coming soon!",
                    type: "info",
                  })
                }
                className="bg-white border border-gray-100 text-[#5f230c] font-black px-8 py-3 rounded-xl hover:shadow-md active:scale-95 transition-all text-sm">
                Update Password
              </button>
            </div>
          </div>
        </div>

        {/* Profile Sidebar */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm text-center space-y-6">
            <div className="w-32 h-32 bg-[#f5f0eb] rounded-3xl mx-auto flex items-center justify-center text-[#5f230c] font-black text-4xl shadow-inner border border-[#5f230c]/10">
              {formData.full_name?.charAt(0) || user?.email?.charAt(0) || "U"}
            </div>
            <div>
              <h4 className="text-2xl font-black text-gray-900 tracking-tight">
                {formData.full_name || "User"}
              </h4>
              <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-blue-100">
                <Shield size={10} />
                Buyer Account
              </div>
            </div>
            <p className="text-xs text-gray-400 font-medium px-4 leading-relaxed">
              Member since{" "}
              {user?.created_at
                ? new Date(user.created_at).toLocaleDateString("en-US", {
                    month: "short",
                    year: "numeric",
                  })
                : "Jan 2024"}
            </p>
          </div>

          <div className="bg-[#1a2b4b] p-8 rounded-[2.5rem] text-white space-y-6 shadow-xl shadow-blue-900/10">
            <h4 className="font-black tracking-tight flex items-center gap-2">
              <Shield size={18} className="text-blue-400" />
              Verified Identity
            </h4>
            <p className="text-sm text-blue-200 leading-relaxed font-medium">
              Your identity is verified and your account is in good standing.
              This builds trust with our community of artisans.
            </p>
            <div className="pt-2 border-t border-white/10 text-center">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400">
                Fully Protected
              </span>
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

export default BuyerProfilePage;
