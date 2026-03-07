"use client";

import React, { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";
import OrderStatusBadge from "@/components/ui/OrderStatusBadge";
import EmptyState from "@/components/ui/EmptyState";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import {
  ShoppingBag,
  ChevronRight,
  Search,
  CheckCircle2,
  Truck,
  PackageCheck,
  Eye,
} from "lucide-react";
import Link from "next/link";
import Toast, { ToastType } from "@/components/ui/Toast";

const SellerOrdersPage = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{
    message: string;
    type: ToastType;
  } | null>(null);

  const tabs = [
    { id: "all", label: "All Orders" },
    { id: "pending", label: "Pending" },
    { id: "confirmed", label: "Confirmed" },
    { id: "shipped", label: "Shipped" },
    { id: "delivered", label: "Delivered" },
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
              buyer: o.buyer?.full_name ?? "Unknown Buyer",
              product: o.product?.name ?? "Unknown Product",
              qty: o.quantity,
              total: o.total_amount,
              status: o.status,
              date: new Date(o.created_at).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              }),
            })),
          );
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const updateStatus = async (orderId: string, newStatus: string) => {
    setToast({ message: `Updating order to ${newStatus}...`, type: "info" });
    const token = localStorage.getItem("access_token");
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (res.ok) {
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)),
        );
        setToast({ message: `Order updated to ${newStatus}`, type: "success" });
      } else {
        setToast({
          message: data.message ?? "Failed to update order",
          type: "error",
        });
      }
    } catch {
      setToast({ message: "Network error. Please try again.", type: "error" });
    }
  };

  const filteredOrders =
    activeTab === "all" ? orders : orders.filter((o) => o.status === activeTab);

  return (
    <DashboardLayout allowedRoles={["seller"]}>
      <PageHeader
        title="Store Orders"
        subtitle="Manage incoming orders and update delivery status for your customers."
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
              placeholder="Order ID or buyer name..."
              className="w-full h-12 pl-11 pr-4 bg-white border border-gray-100 rounded-xl outline-none focus:border-[#5f230c] text-sm font-bold"
            />
          </div>
        </div>

        {loading ? (
          <div className="py-20">
            <LoadingSpinner />
          </div>
        ) : filteredOrders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50/50 text-[10px] font-black uppercase tracking-widest text-gray-400">
                <tr>
                  <th className="px-8 py-5">Order</th>
                  <th className="px-8 py-5">Buyer</th>
                  <th className="px-8 py-5">Total Sale</th>
                  <th className="px-8 py-5">Status</th>
                  <th className="px-8 py-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-gray-50/80 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="space-y-1">
                        <p className="font-black text-gray-900 leading-tight">
                          {order.product}
                        </p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                          {order.id} • {order.date}
                        </p>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="font-bold text-gray-600">
                        {order.buyer}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <span className="font-black text-gray-900 italic text-lg">
                        Birr {order.total.toLocaleString()}
                      </span>
                      <p className="text-[10px] text-gray-400 font-bold">
                        Qty: {order.qty}
                      </p>
                    </td>
                    <td className="px-8 py-6">
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center justify-end gap-2">
                        {order.status === "pending" && (
                          <button
                            onClick={() => updateStatus(order.id, "confirmed")}
                            className="p-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm group-hover:scale-105 active:scale-95"
                            title="Confirm Order">
                            <CheckCircle2 size={18} />
                          </button>
                        )}
                        {order.status === "confirmed" && (
                          <button
                            onClick={() => updateStatus(order.id, "shipped")}
                            className="p-3 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all shadow-sm group-hover:scale-105 active:scale-95"
                            title="Mark as Shipped">
                            <Truck size={18} />
                          </button>
                        )}
                        {order.status === "shipped" && (
                          <button
                            onClick={() => updateStatus(order.id, "delivered")}
                            className="p-3 bg-green-50 text-green-600 rounded-xl hover:bg-green-600 hover:text-white transition-all shadow-sm group-hover:scale-105 active:scale-95"
                            title="Mark as Delivered">
                            <PackageCheck size={18} />
                          </button>
                        )}
                        <Link
                          href={`/dashboard/seller/orders/${order.id}`}
                          className="p-3 bg-gray-50 text-gray-400 rounded-xl hover:bg-gray-900 hover:text-white transition-all shadow-sm group-hover:scale-105 active:scale-95"
                          title="View Details">
                          <Eye size={18} />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-20">
            <EmptyState
              icon={ShoppingBag}
              title="No orders found"
              description={
                activeTab === "all"
                  ? "Your shop hasn't received any orders yet. Keep improving your listings!"
                  : `No ${activeTab} orders found.`
              }
            />
          </div>
        )}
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

export default SellerOrdersPage;
