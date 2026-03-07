"use client";

import React, { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";
import StatCard from "@/components/ui/StatCard";
import {
  ShieldCheck,
  Users,
  Store,
  ShoppingBag,
  ArrowRight,
  AlertTriangle,
} from "lucide-react";
import Link from "next/link";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    pendingVerifications: 5,
    totalUsers: 1240,
    totalProducts: 856,
    totalOrders: 3200,
  });
  const [recentVerifications, setRecentVerifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      setLoading(false);
      return;
    }

    Promise.all([
      fetch("/api/admin/verifications?status=pending&limit=5", {
        headers: { Authorization: `Bearer ${token}` },
      }).then((r) => r.json()),
      fetch("/api/admin/users?limit=1", {
        headers: { Authorization: `Bearer ${token}` },
      }).then((r) => r.json()),
      fetch("/api/products?limit=1", {
        headers: { Authorization: `Bearer ${token}` },
      }).then((r) => r.json()),
      fetch("/api/orders?limit=1", {
        headers: { Authorization: `Bearer ${token}` },
      }).then((r) => r.json()),
    ])
      .then(([verificationsData, usersData, productsData, ordersData]) => {
        setStats({
          pendingVerifications: verificationsData.count ?? 0,
          totalUsers: usersData.count ?? 0,
          totalProducts: productsData.count ?? 0,
          totalOrders: ordersData.count ?? 0,
        });
        setRecentVerifications(
          (verificationsData.data ?? []).map((a: any) => ({
            id: a.id,
            name: a.full_name,
            type: a.role ?? "seller",
            date: new Date(a.created_at).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            }),
          })),
        );
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout allowedRoles={["admin"]}>
      <PageHeader
        title="Admin Control Center"
        subtitle="Monitor platform activity, approve artisan applications, and manage global settings."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <StatCard
          icon={ShieldCheck}
          label="Pending Reviews"
          value={stats.pendingVerifications}
          color="amber"
        />
        <StatCard
          icon={Users}
          label="Total Members"
          value={stats.totalUsers.toLocaleString()}
          color="blue"
        />
        <StatCard
          icon={Store}
          label="Live Products"
          value={stats.totalProducts.toLocaleString()}
          color="green"
        />
        <StatCard
          icon={ShoppingBag}
          label="Total Orders"
          value={stats.totalOrders.toLocaleString()}
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Verification Queue Alert */}
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
          <div className="p-8 border-b border-gray-50 flex items-center justify-between">
            <h3 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-3">
              <div className="w-8 h-8 bg-amber-50 text-amber-500 rounded-lg flex items-center justify-center">
                <AlertTriangle size={18} />
              </div>
              Verification Queue
            </h3>
            <Link
              href="/dashboard/admin/verifications"
              className="text-sm font-bold text-[#5f230c] hover:underline flex items-center gap-1">
              Process All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="p-8 space-y-6 flex-1">
            {loading ? (
              <LoadingSpinner />
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {recentVerifications.map((app) => (
                  <div
                    key={app.id}
                    className="flex items-center justify-between p-5 bg-gray-50 rounded-2xl border border-gray-100 group hover:bg-white hover:shadow-md transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-gray-400 font-black shadow-inner border border-gray-100 uppercase">
                        {app.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-black text-gray-900 leading-tight">
                          {app.name}
                        </p>
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${app.type === "seller" ? "bg-blue-50 text-blue-600" : "bg-purple-50 text-purple-600"}`}>
                            {app.type}
                          </span>
                          <span className="text-[10px] text-gray-400 font-bold">
                            {app.date}
                          </span>
                        </div>
                      </div>
                    </div>
                    <Link
                      href="/dashboard/admin/verifications"
                      className="bg-white border border-gray-100 text-[#5f230c] font-black px-4 py-2 rounded-xl text-xs hover:bg-[#5f230c] hover:text-white transition-all shadow-sm active:scale-95">
                      Review
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[#1a2b4b] rounded-[2.5rem] p-10 text-white shadow-xl shadow-blue-900/10 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500/10 blur-3xl rounded-full" />
            <h3 className="text-2xl font-black mb-4 leading-tight italic font-serif">
              Platform Health
            </h3>
            <p className="text-blue-200 text-sm font-medium leading-relaxed mb-8">
              All systems are operational. Global sales are up 12% this week
              compared to previous.
            </p>
            <div className="flex items-center gap-2 text-green-400">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">
                Active & Stable
              </span>
            </div>
          </div>

          <div className="bg-white rounded-[2.5rem] border border-gray-100 p-8 shadow-sm space-y-4">
            <h3 className="font-black text-gray-900 tracking-tight">
              Admin Quick Actions
            </h3>
            <div className="grid grid-cols-1 gap-3">
              {[
                {
                  label: "Manage All Users",
                  href: "/dashboard/admin/users",
                  icon: Users,
                },
                {
                  label: "Audit Products",
                  href: "/dashboard/admin/products",
                  icon: Store,
                },
                {
                  label: "Platform Orders",
                  href: "/dashboard/admin/orders",
                  icon: ShoppingBag,
                },
              ].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-900 hover:text-white transition-all group">
                  <div className="flex items-center gap-3 font-bold text-sm">
                    <link.icon size={18} />
                    <span>{link.label}</span>
                  </div>
                  <ChevronRight
                    size={16}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

const ChevronRight = ({
  size,
  className,
}: {
  size: number;
  className: string;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}>
    <path d="m9 18 6-6-6-6" />
  </svg>
);

export default AdminDashboard;
