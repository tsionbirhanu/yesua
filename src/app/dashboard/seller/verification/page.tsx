"use client";

import React, { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";
import {
  ShieldCheck,
  Clock,
  FileCheck,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const SellerVerificationPage = () => {
  const [status, setStatus] = useState<"pending" | "approved" | "rejected">(
    "pending",
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      setLoading(false);
      return;
    }
    fetch("/api/auth/me", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((d) => {
        const verStatus = d.data?.profile?.verification_status;
        if (verStatus) setStatus(verStatus);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const timeline = [
    {
      label: "Submitted",
      date: "Mar 1, 2024",
      status: "done",
      icon: FileCheck,
    },
    {
      label: "Under Review",
      date: "Mar 2, 2024",
      status: "current",
      icon: Clock,
    },
    { label: "Decision", date: null, status: "pending", icon: ShieldCheck },
  ];

  return (
    <DashboardLayout allowedRoles={["seller"]}>
      <PageHeader
        title="Verification Status"
        subtitle="Track your account verification progress. Verified sellers get premium badges and higher visibility."
      />

      <div className="max-w-3xl">
        {status === "pending" && (
          <div className="bg-white p-12 rounded-[3.5rem] border border-gray-100 shadow-sm space-y-12">
            <div className="text-center space-y-4">
              <div className="w-24 h-24 bg-amber-50 text-amber-500 rounded-3xl flex items-center justify-center mx-auto mb-6 animate-pulse">
                <Clock size={48} />
              </div>
              <h2 className="text-3xl font-black text-gray-900 tracking-tight">
                Your application is under review
              </h2>
              <p className="text-gray-500 font-medium max-w-md mx-auto">
                Our team is currently verifying your documents. This typically
                takes 1-2 business days.
              </p>
            </div>

            <div className="relative pt-10 px-10">
              <div className="absolute top-[82px] left-[52px] right-[52px] h-1.5 bg-gray-50 -z-0 rounded-full" />
              <div className="flex justify-between relative z-10">
                {timeline.map((item, idx) => (
                  <div key={item.label} className="flex flex-col items-center">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center border-4 ${
                        item.status === "done"
                          ? "bg-[#5f230c] border-[#5f230c] text-white"
                          : item.status === "current"
                            ? "bg-white border-[#5f230c] text-[#5f230c]"
                            : "bg-white border-gray-50 text-gray-300"
                      }`}>
                      <item.icon size={24} />
                    </div>
                    <p
                      className={`mt-4 text-[10px] font-black uppercase tracking-widest ${item.status === "pending" ? "text-gray-300" : "text-gray-900"}`}>
                      {item.label}
                    </p>
                    {item.date && (
                      <p className="text-[10px] text-gray-400 font-bold mt-1">
                        {item.date}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl space-y-4">
              <h4 className="font-black text-gray-900 flex items-center gap-2">
                <AlertCircle size={18} className="text-amber-500" />
                What can I do now?
              </h4>
              <ul className="space-y-3">
                {[
                  "You can still post and manage products.",
                  "Your products will be visible to customers.",
                  "Payment withdrawals may be delayed until verified.",
                  "Artisan badge will be applied once approved.",
                ].map((text) => (
                  <li
                    key={text}
                    className="flex items-start gap-3 text-sm text-gray-500 font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {status === "approved" && (
          <div className="bg-white p-12 rounded-[3.5rem] border-2 border-green-100 shadow-xl shadow-green-500/5 text-center space-y-8">
            <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 size={56} />
            </div>
            <div className="space-y-4">
              <h2 className="text-4xl font-black text-gray-900 tracking-tight italic">
                You're Verified! ✅
              </h2>
              <p className="text-gray-500 font-medium max-w-sm mx-auto">
                Congratulations! Your identity and shop details have been
                verified. You now have full access to all features.
              </p>
            </div>
            <div className="pt-4">
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-[#1a2b4b] text-white rounded-2xl font-black text-xs uppercase tracking-widest">
                <ShieldCheck size={16} className="text-amber-400" />
                Trusted Artisan Status
              </div>
            </div>
          </div>
        )}

        {status === "rejected" && (
          <div className="bg-white p-12 rounded-[3.5rem] border-2 border-red-100 shadow-xl shadow-red-500/5 space-y-10">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center shrink-0">
                <AlertCircle size={40} />
              </div>
              <div className="space-y-1">
                <h2 className="text-3xl font-black text-gray-900 tracking-tight">
                  Application Rejected
                </h2>
                <p className="text-red-500 font-black text-xs uppercase tracking-widest">
                  Action Required
                </p>
              </div>
            </div>

            <div className="bg-red-50 p-8 rounded-3xl space-y-3 border border-red-100">
              <p className="text-xs font-black text-red-800 uppercase tracking-widest">
                Admin Note:
              </p>
              <p className="text-red-700 font-medium leading-relaxed italic">
                "The national ID photo you uploaded is too blurry to read.
                Please re-upload a clear, well-lit photo of both sides of your
                ID."
              </p>
            </div>

            <button className="w-full h-16 bg-red-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-red-600/20 hover:bg-red-700 transition-all active:scale-95">
              Update Documents & Resubmit
            </button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default SellerVerificationPage;
