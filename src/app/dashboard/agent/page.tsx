"use client";

import React, { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";
import StatCard from "@/components/ui/StatCard";
import VerificationBanner from "@/components/layout/VerificationBanner";
import OrderStatusBadge from "@/components/ui/OrderStatusBadge";
import {
  Users,
  Store,
  Wallet,
  Percent,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";
import Link from "next/link";

const AgentDashboard = () => {
  const [stats, setStats] = useState({
    managedSellers: 5,
    totalProducts: 42,
    commissionRate: 10,
    totalEarnings: 8400,
  });
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      setLoading(false);
      return;
    }

    Promise.all([
      fetch("/api/orders", {
        headers: { Authorization: `Bearer ${token}` },
      }).then((r) => r.json()),
      fetch("/api/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      }).then((r) => r.json()),
    ])
      .then(([ordersData, meData]) => {
        const orders = ordersData.data ?? [];
        const commRate = meData.data?.profile?.commission_rate ?? 10;
        const delivered = orders.filter((o: any) => o.status === "delivered");
        const totalEarned = delivered.reduce(
          (s: number, o: any) => s + (o.total_amount * commRate) / 100,
          0,
        );
        setStats({
          managedSellers:
            meData.data?.profile?.managed_sellers_count ?? orders.length,
          totalProducts: ordersData.count ?? orders.length,
          commissionRate: commRate,
          totalEarnings: totalEarned,
        });
        setRecentOrders(
          orders.slice(0, 5).map((o: any) => ({
            id: o.id,
            seller: o.seller?.shop_name ?? o.seller?.full_name ?? "Unknown",
            amount: o.total_amount,
            commission: (o.total_amount * commRate) / 100,
            status: o.status,
            date: new Date(o.created_at).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            }),
          })),
        );
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout allowedRoles={["agent"]}>
      <VerificationBanner status="approved" role="agent" />

      <PageHeader
        title="Agent Dashboard"
        subtitle="Overview of your managed sellers, product listings, and earned commissions."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <StatCard
          icon={Users}
          label="Managed Sellers"
          value={stats.managedSellers}
          color="blue"
        />
        <StatCard
          icon={Store}
          label="Total Products"
          value={stats.totalProducts}
          color="amber"
        />
        <StatCard
          icon={Percent}
          label="Commission Rate"
          value={`${stats.commissionRate}%`}
          color="green"
        />
        <StatCard
          icon={Wallet}
          label="Total Earnings"
          value={`Birr ${stats.totalEarnings.toLocaleString()}`}
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-gray-50 flex items-center justify-between">
            <h3 className="text-xl font-black text-gray-900 tracking-tight">
              Recent Seller Activity
            </h3>
            <Link
              href="/dashboard/agent/orders"
              className="text-sm font-bold text-[#5f230c] hover:underline flex items-center gap-1">
              All Orders <ArrowRight size={14} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50/50 text-[10px] font-black uppercase tracking-widest text-gray-400">
                <tr>
                  <th className="px-8 py-5">Order ID</th>
                  <th className="px-8 py-5">Seller</th>
                  <th className="px-8 py-5">Commission</th>
                  <th className="px-8 py-5">Status</th>
                  <th className="px-8 py-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-gray-50 transition-colors group">
                    <td className="px-8 py-6">
                      <p className="font-bold text-gray-900">{order.id}</p>
                      <p className="text-[10px] text-gray-400 font-bold">
                        {order.date}
                      </p>
                    </td>
                    <td className="px-8 py-6">
                      <span className="font-bold text-gray-700">
                        {order.seller}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <span className="font-black text-green-600 italic">
                        Birr {order.commission}
                      </span>
                      <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest">
                        of Birr {order.amount}
                      </p>
                    </td>
                    <td className="px-8 py-6">
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td className="px-8 py-6 text-right">
                      <Link
                        href={`/dashboard/agent/orders/${order.id}`}
                        className="p-2.5 bg-gray-50 text-gray-400 rounded-xl hover:bg-[#5f230c] hover:text-white transition-all inline-block">
                        <ArrowRight size={18} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[#1a2b4b] rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-xl shadow-blue-900/10">
            <h3 className="text-xl font-black mb-6 leading-tight">
              Grow your <br />
              seller network
            </h3>
            <p className="text-blue-200 text-sm font-medium mb-8 leading-relaxed">
              Refer more artisans and increase your monthly commission earnings.
            </p>
            <button className="w-full bg-white text-[#1a2b4b] px-6 py-4 rounded-xl font-black text-sm hover:bg-amber-400 transition-all">
              Refer a Seller
            </button>
          </div>

          <div className="bg-white rounded-[2.5rem] border border-gray-100 p-8 shadow-sm space-y-4">
            <h3 className="font-black text-gray-900 tracking-tight">
              Agent Tasks
            </h3>
            <div className="grid grid-cols-1 gap-3">
              {[
                {
                  label: "My Sellers",
                  href: "/dashboard/agent/sellers",
                  icon: Users,
                  count: stats.managedSellers,
                },
                {
                  label: "Manage Products",
                  href: "/dashboard/agent/products",
                  icon: Store,
                  count: stats.totalProducts,
                },
                {
                  label: "Earnings History",
                  href: "/dashboard/agent/earnings",
                  icon: Wallet,
                },
              ].map((task) => (
                <Link
                  key={task.label}
                  href={task.href}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-md transition-all group border border-transparent hover:border-gray-100">
                  <div className="flex items-center gap-3 text-gray-600">
                    <task.icon size={18} />
                    <span className="text-sm font-bold">{task.label}</span>
                  </div>
                  {task.count !== undefined && (
                    <span className="bg-gray-100 text-gray-400 px-2.5 py-1 rounded-lg text-[10px] font-black group-hover:bg-[#5f230c] group-hover:text-white transition-colors">
                      {task.count}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AgentDashboard;
