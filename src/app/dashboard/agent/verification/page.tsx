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

const AgentVerificationPage = () => {
  const [status, setStatus] = useState<"pending" | "approved" | "rejected">(
    "approved",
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
      date: "Jan 15, 2024",
      status: "done",
      icon: FileCheck,
    },
    {
      label: "Under Review",
      date: "Jan 16, 2024",
      status: "done",
      icon: Clock,
    },
    {
      label: "Decision",
      date: "Jan 18, 2024",
      status: "done",
      icon: ShieldCheck,
    },
  ];

  return (
    <DashboardLayout allowedRoles={["agent"]}>
      <PageHeader
        title="Verification Status"
        subtitle="Review your agent certification status and official platform badges."
      />

      <div className="max-w-3xl">
        {status === "approved" && (
          <div className="bg-white p-12 rounded-[3.5rem] border-2 border-green-100 shadow-xl shadow-green-500/5 text-center space-y-12">
            <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 size={56} />
            </div>
            <div className="space-y-4">
              <h2 className="text-4xl font-black text-gray-900 tracking-tight italic">
                Your Account is Verified ✅
              </h2>
              <p className="text-gray-500 font-medium max-w-sm mx-auto">
                Congratulations! You are an officially certified YESUA agent.
                You have full access to managed seller features and commission
                earnings.
              </p>
            </div>
            <div className="pt-4">
              <div className="inline-flex items-center gap-3 px-8 py-4 bg-[#1a2b4b] text-white rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-xl shadow-blue-900/20">
                <ShieldCheck size={20} className="text-amber-400" />
                Certified Platform Agent
              </div>
            </div>

            <div className="pt-12 border-t border-gray-50">
              <div className="grid grid-cols-3 gap-8">
                {timeline.map((item) => (
                  <div key={item.label} className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-gray-50 text-[#5f230c] rounded-xl flex items-center justify-center mb-3">
                      <item.icon size={20} />
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-900">
                      {item.label}
                    </p>
                    <p className="text-[10px] text-gray-400 font-bold">
                      {item.date}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {status === "pending" && (
          <div className="bg-white p-12 rounded-[3.5rem] border border-gray-100 shadow-sm text-center space-y-8">
            <div className="w-20 h-20 bg-amber-50 text-amber-500 rounded-3xl flex items-center justify-center mx-auto animate-pulse">
              <Clock size={40} />
            </div>
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">
              Certification Pending
            </h2>
            <p className="text-gray-500 font-medium max-w-md mx-auto">
              Our admin team is reviewing your agent application and operating
              area details. We'll notify you once a decision is made.
            </p>
          </div>
        )}

        {status === "rejected" && (
          <div className="bg-white p-12 rounded-[3.5rem] border-2 border-red-100 shadow-xl shadow-red-500/5 space-y-8">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center shrink-0">
                <AlertCircle size={40} />
              </div>
              <h2 className="text-3xl font-black text-gray-900 tracking-tight leading-tight">
                Certification <br />
                Rejected
              </h2>
            </div>
            <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
              <p className="text-sm text-red-700 font-medium">
                Please contact support or resubmit your operating area
                documents.
              </p>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default AgentVerificationPage;
