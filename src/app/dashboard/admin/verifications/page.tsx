"use client";

import React, { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import EmptyState from "@/components/ui/EmptyState";
import Modal from "@/components/ui/Modal";
import {
  ShieldCheck,
  Search,
  Check,
  X,
  Eye,
  FileText,
  Calendar,
  ExternalLink,
} from "lucide-react";
import Toast, { ToastType } from "@/components/ui/Toast";

const AdminVerificationsPage = () => {
  const [activeTab, setActiveTab] = useState("pending");
  const [apps, setApps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedApp, setSelectedApp] = useState<any>(null);
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [rejectNote, setRejectNote] = useState("");
  const [toast, setToast] = useState<{
    message: string;
    type: ToastType;
  } | null>(null);

  const tabs = [
    { id: "pending", label: "Pending" },
    { id: "approved", label: "Approved" },
    { id: "rejected", label: "Rejected" },
  ];

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      setLoading(false);
      return;
    }
    setLoading(true);
    fetch(`/api/admin/verifications?status=${activeTab}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => {
        if (d.data) {
          setApps(
            d.data.map((a: any) => ({
              id: a.id,
              name: a.full_name,
              type: a.role ?? "seller",
              email: a.email ?? "",
              national_id: a.national_id ?? "",
              date: a.created_at,
              status: a.verification_status ?? activeTab,
              docs: {
                front: a.national_id_front ?? "",
                back: a.national_id_back ?? "",
              },
            })),
          );
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [activeTab]);

  const handleAction = async (id: string, action: "approve" | "reject") => {
    const token = localStorage.getItem("access_token");
    const body: any = {
      status: action === "approve" ? "approved" : "rejected",
    };
    if (action === "reject" && rejectNote) body.rejection_note = rejectNote;
    const res = await fetch(`/api/admin/verifications/${id}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    if (res.ok) {
      setApps(apps.filter((a) => a.id !== id));
      setToast({
        message: `Application ${action === "approve" ? "approved" : "rejected"} successfully`,
        type: "success",
      });
    } else {
      setToast({ message: "Action failed. Please try again.", type: "error" });
    }
    setRejectModalOpen(false);
    setSelectedApp(null);
    setRejectNote("");
  };

  const filteredApps = apps.filter((a) => a.status === activeTab);

  return (
    <DashboardLayout allowedRoles={["admin"]}>
      <PageHeader
        title="Verifications"
        subtitle="Review and process applications from new sellers and agents."
      />

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden mb-10">
        <div className="p-8 flex flex-col lg:flex-row items-center justify-between gap-6 border-b border-gray-50 bg-gray-50/30">
          <div className="flex items-center gap-1 bg-white p-1.5 rounded-2xl border border-gray-100 shadow-inner overflow-x-auto w-full lg:w-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-[#5f230c] text-white shadow-lg shadow-[#5f230c]/20"
                    : "text-gray-400 hover:text-gray-900"
                }`}>
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-64">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={16}
            />
            <input
              type="text"
              placeholder="Search by name or ID..."
              className="w-full h-12 pl-11 pr-4 bg-white border border-gray-100 rounded-xl outline-none focus:border-[#5f230c] text-sm font-bold shadow-inner"
            />
          </div>
        </div>

        {loading ? (
          <div className="py-20">
            <LoadingSpinner />
          </div>
        ) : filteredApps.length > 0 ? (
          <div className="divide-y divide-gray-50">
            {filteredApps.map((app) => (
              <div
                key={app.id}
                className="p-8 hover:bg-gray-50 transition-all group flex flex-col lg:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-6 w-full lg:w-auto">
                  <div className="w-16 h-16 rounded-2xl bg-[#f5f0eb] flex items-center justify-center text-[#5f230c] font-black text-xl shadow-inner border border-[#5f230c]/10 shrink-0">
                    {app.name.charAt(0)}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-black text-gray-900 leading-tight">
                      {app.name}
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      <span
                        className={`text-[8px] font-black uppercase tracking-[0.2em] px-2.5 py-1 rounded-full ${app.type === "seller" ? "bg-blue-50 text-blue-600 border border-blue-100" : "bg-purple-50 text-purple-600 border border-purple-100"}`}>
                        {app.type}
                      </span>
                      <p className="flex items-center gap-1.5 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                        <FileText size={12} /> {app.national_id}
                      </p>
                      <p className="flex items-center gap-1.5 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                        <Calendar size={12} /> {app.date}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 w-full lg:w-auto justify-end">
                  <button
                    onClick={() => setSelectedApp(app)}
                    className="p-3 bg-gray-50 text-gray-400 rounded-xl hover:bg-gray-900 hover:text-white transition-all shadow-sm active:scale-95 flex items-center gap-2 font-black text-[10px] uppercase tracking-widest">
                    <Eye size={16} />
                    View Docs
                  </button>
                  {app.status === "pending" && (
                    <>
                      <button
                        onClick={() => handleAction(app.id, "approve")}
                        className="p-3 bg-green-50 text-green-600 rounded-xl hover:bg-green-600 hover:text-white transition-all shadow-sm active:scale-95"
                        title="Approve">
                        <Check size={20} />
                      </button>
                      <button
                        onClick={() => {
                          setSelectedApp(app);
                          setRejectModalOpen(true);
                        }}
                        className="p-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-sm active:scale-95"
                        title="Reject">
                        <X size={20} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20">
            <EmptyState
              icon={ShieldCheck}
              title={`No ${activeTab} applications`}
              description={`There are currently no applications marked as ${activeTab}. Check back later.`}
            />
          </div>
        )}
      </div>

      {/* Review Modal */}
      <Modal
        isOpen={!!selectedApp && !rejectModalOpen}
        onClose={() => setSelectedApp(null)}
        title="Application Review"
        size="lg">
        {selectedApp && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  National ID (Front)
                </p>
                <div className="rounded-2xl overflow-hidden border-4 border-gray-50 shadow-lg h-64 relative group">
                  <img
                    src={selectedApp.docs.front}
                    alt="ID Front"
                    className="w-full h-full object-cover"
                  />
                  <a
                    href={selectedApp.docs.front}
                    target="_blank"
                    className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ExternalLink className="text-white" size={32} />
                  </a>
                </div>
              </div>
              <div className="space-y-3">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  National ID (Back)
                </p>
                <div className="rounded-2xl overflow-hidden border-4 border-gray-50 shadow-lg h-64 relative group">
                  <img
                    src={selectedApp.docs.back}
                    alt="ID Back"
                    className="w-full h-full object-cover"
                  />
                  <a
                    href={selectedApp.docs.back}
                    target="_blank"
                    className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ExternalLink className="text-white" size={32} />
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl space-y-4">
              <h4 className="font-black text-gray-900 uppercase text-xs tracking-widest">
                User Details
              </h4>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">
                    Email
                  </p>
                  <p className="font-bold text-gray-900">{selectedApp.email}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">
                    ID Number
                  </p>
                  <p className="font-bold text-gray-900">
                    {selectedApp.national_id}
                  </p>
                </div>
              </div>
            </div>

            {selectedApp.status === "pending" && (
              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => setRejectModalOpen(true)}
                  className="flex-1 h-16 bg-red-50 text-red-600 rounded-2xl font-black text-lg hover:bg-red-600 hover:text-white transition-all">
                  Reject
                </button>
                <button
                  onClick={() => handleAction(selectedApp.id, "approve")}
                  className="flex-1 h-16 bg-green-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-green-600/20 hover:bg-green-700 transition-all">
                  Approve Application
                </button>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Reject Modal */}
      <Modal
        isOpen={rejectModalOpen}
        onClose={() => setRejectModalOpen(false)}
        title="Reject Application"
        size="md">
        <div className="space-y-6 py-4">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">
              Reason for Rejection
            </label>
            <textarea
              rows={4}
              className="w-full bg-gray-50 border-2 border-transparent rounded-[2rem] p-6 outline-none focus:border-red-500 focus:bg-white transition-all font-bold text-sm resize-none"
              placeholder="e.g. ID photos are blurry..."
              value={rejectNote}
              onChange={(e) => setRejectNote(e.target.value)}
            />
          </div>
          <button
            onClick={() => handleAction(selectedApp?.id, "reject")}
            className="w-full h-16 bg-red-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-red-600/20 hover:bg-red-700 transition-all">
            Confirm Rejection
          </button>
        </div>
      </Modal>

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

export default AdminVerificationsPage;
