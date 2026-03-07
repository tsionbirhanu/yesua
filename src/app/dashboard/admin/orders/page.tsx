"use client";

import React, { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";
import OrderStatusBadge from "@/components/ui/OrderStatusBadge";
import EmptyState from "@/components/ui/EmptyState";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import Toast, { ToastType } from "@/components/ui/Toast";
import { ShoppingBag, ChevronRight, Search } from "lucide-react";
import Link from "next/link";

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [toast, setToast] = useState<{
    message: string;
    type: ToastType;
  } | null>(null);

  const tabs = [
    { id: "all", label: "All" },
    { id: "pending", label: "Pending" },
    { id: "confirmed", label: "Confirmed" },
    { id: "shipped", label: "Shipped" },
    { id: "delivered", label: "Delivered" },
    { id: "cancelled", label: "Cancelled" },
  ];

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      setLoading(false);
      return;
    }
    fetch("/api/orders", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((d) => {
        if (d.data) {
          setOrders(
            d.data.map((o: any) => ({
              id: o.id,
              buyer: o.buyer?.full_name ?? "Unknown",
              seller:
                o.seller?.shop_name ?? o.seller?.user?.full_name ?? "Unknown",
              product: o.product?.name ?? "Unknown Product",
              amount: o.total_amount,
              status: o.status,
              date: new Date(o.created_at).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              }),
            })),
          );
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filteredOrders = orders.filter((o) => {
    const matchesTab = activeTab === "all" || o.status === activeTab;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      o.id.toLowerCase().includes(q) ||
      o.buyer.toLowerCase().includes(q) ||
      o.product.toLowerCase().includes(q);
    return matchesTab && matchesSearch;
  });

  return (
    <DashboardLayout allowedRoles={["admin"]}>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      <PageHeader
        title="Global Orders"
        subtitle="View and monitor all transactions across the YESUA platform."
      />

      {/* Tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
              activeTab === tab.id
                ? "text-white shadow-md"
                : "bg-white text-gray-500 border border-gray-200 hover:border-gray-300"
            }`}
            style={activeTab === tab.id ? { backgroundColor: "#5f230c" } : {}}>
            {tab.label}
            {tab.id !== "all" && (
              <span className="ml-1.5 text-xs opacity-70">
                ({orders.filter((o) => o.status === tab.id).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-md">
        <Search
          size={16}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="text"
          placeholder="Search by order ID, buyer, or product…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-300"
        />
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : filteredOrders.length === 0 ? (
        <EmptyState
          icon={ShoppingBag}
          title="No orders found"
          description={
            activeTab === "all"
              ? "No orders have been placed on the platform yet."
              : `No ${activeTab} orders found.`
          }
        />
      ) : (
        <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-[10px] font-black uppercase tracking-widest text-gray-400">
                <tr>
                  <th className="px-8 py-5">Order ID</th>
                  <th className="px-8 py-5">Buyer</th>
                  <th className="px-8 py-5">Seller</th>
                  <th className="px-8 py-5">Product</th>
                  <th className="px-8 py-5">Amount</th>
                  <th className="px-8 py-5">Status</th>
                  <th className="px-8 py-5">Date</th>
                  <th className="px-8 py-5"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-8 py-5">
                      <span className="font-mono text-xs font-bold text-gray-500">
                        #{order.id.slice(-8).toUpperCase()}
                      </span>
                    </td>
                    <td className="px-8 py-5 font-semibold text-sm text-gray-900">
                      {order.buyer}
                    </td>
                    <td className="px-8 py-5 text-sm text-gray-600">
                      {order.seller}
                    </td>
                    <td className="px-8 py-5 text-sm text-gray-800 max-w-[180px] truncate">
                      {order.product}
                    </td>
                    <td
                      className="px-8 py-5 font-bold text-sm"
                      style={{ color: "#5f230c" }}>
                      Birr {order.amount.toLocaleString()}
                    </td>
                    <td className="px-8 py-5">
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td className="px-8 py-5 text-sm text-gray-500">
                      {order.date}
                    </td>
                    <td className="px-8 py-5">
                      <Link
                        href={`/dashboard/admin/orders/${order.id}`}
                        className="flex items-center gap-1 text-sm font-bold hover:underline"
                        style={{ color: "#5f230c" }}>
                        View <ChevronRight size={14} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-8 py-4 border-t border-gray-50 bg-gray-50/30 text-xs text-gray-400 font-medium">
            Showing {filteredOrders.length} of {orders.length} orders
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default AdminOrdersPage;
