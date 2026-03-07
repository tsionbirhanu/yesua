"use client";

import React, { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";
import OrderStatusBadge from "@/components/ui/OrderStatusBadge";
import EmptyState from "@/components/ui/EmptyState";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import Toast, { ToastType } from "@/components/ui/Toast";
import {
  ShoppingBag,
  ChevronRight,
  CheckCircle2,
  Truck,
  PackageCheck,
} from "lucide-react";
import Link from "next/link";

const AgentOrdersPage = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [commissionRate, setCommissionRate] = useState(10); // default 10%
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

    // Fetch agent profile to get commission rate
    fetch("/api/auth/me", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((d) => {
        if (d.data?.agent?.commission_rate) {
          setCommissionRate(Number(d.data.agent.commission_rate));
        }
      })
      .catch(() => {});

    // Fetch orders
    fetch("/api/orders", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((d) => {
        if (d.data) {
          setOrders(
            d.data.map((o: any) => ({
              id: o.id,
              seller:
                o.seller?.shop_name ??
                o.seller?.user?.full_name ??
                "Unknown Seller",
              product: o.product?.name ?? "Unknown Product",
              buyer: o.buyer?.full_name ?? "Unknown Buyer",
              amount: o.total_amount,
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

  const nextStatus: Record<string, string> = {
    pending: "confirmed",
    confirmed: "shipped",
    shipped: "delivered",
  };

  const nextStatusLabel: Record<string, string> = {
    pending: "Confirm",
    confirmed: "Mark Shipped",
    shipped: "Mark Delivered",
  };

  const nextStatusIcon: Record<string, React.ReactNode> = {
    pending: <CheckCircle2 size={13} />,
    confirmed: <Truck size={13} />,
    shipped: <PackageCheck size={13} />,
  };

  const filteredOrders =
    activeTab === "all" ? orders : orders.filter((o) => o.status === activeTab);

  const totalCommission = orders
    .filter((o) => o.status === "delivered")
    .reduce((sum, o) => sum + (o.amount * commissionRate) / 100, 0);

  return (
    <DashboardLayout allowedRoles={["agent"]}>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      <PageHeader
        title="Managed Orders"
        subtitle="Track orders from your managed sellers and update delivery status."
      />

      {/* Commission summary */}
      <div className="bg-white border border-gray-100 rounded-[2rem] px-8 py-5 mb-8 flex items-center justify-between shadow-sm">
        <div>
          <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-0.5">
            Commission Rate
          </p>
          <p className="text-2xl font-black" style={{ color: "#5f230c" }}>
            {commissionRate}%
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-0.5">
            Earned (Delivered)
          </p>
          <p className="text-2xl font-black text-green-700">
            Birr{" "}
            {totalCommission.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>
        </div>
      </div>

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

      {loading ? (
        <LoadingSpinner />
      ) : filteredOrders.length === 0 ? (
        <EmptyState
          icon={ShoppingBag}
          title="No orders found"
          description={
            activeTab === "all"
              ? "No orders are assigned to you yet."
              : `No ${activeTab} orders.`
          }
        />
      ) : (
        <div className="space-y-3">
          {filteredOrders.map((order) => {
            const commission = (order.amount * commissionRate) / 100;
            return (
              <div
                key={order.id}
                className="bg-white rounded-[2rem] border border-gray-100 shadow-sm px-8 py-5 flex items-center gap-6 hover:shadow-md transition-shadow">
                {/* Order ID + date */}
                <div className="min-w-[100px]">
                  <p className="font-mono text-xs font-bold text-gray-400">
                    #{order.id.slice(-8).toUpperCase()}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">{order.date}</p>
                </div>

                {/* Product + seller */}
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm text-gray-900 truncate">
                    {order.product}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    Seller: {order.seller}
                  </p>
                </div>

                {/* Buyer */}
                <div className="hidden md:block min-w-[130px]">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-0.5">
                    Buyer
                  </p>
                  <p className="text-sm text-gray-700 font-medium truncate">
                    {order.buyer}
                  </p>
                </div>

                {/* Amount + commission */}
                <div className="text-right min-w-[110px]">
                  <p className="text-sm font-bold text-gray-900">
                    Birr {order.amount.toLocaleString()}
                  </p>
                  <p className="text-xs text-green-600 font-semibold mt-0.5">
                    +Birr{" "}
                    {commission.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}{" "}
                    comm.
                  </p>
                </div>

                {/* Status */}
                <div className="min-w-[100px] flex justify-center">
                  <OrderStatusBadge status={order.status} />
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  {nextStatus[order.status] && (
                    <button
                      onClick={() =>
                        updateStatus(order.id, nextStatus[order.status])
                      }
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100 transition-colors">
                      {nextStatusIcon[order.status]}{" "}
                      {nextStatusLabel[order.status]}
                    </button>
                  )}
                  <Link
                    href={`/dashboard/agent/orders/${order.id}`}
                    className="p-2 rounded-xl hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-700">
                    <ChevronRight size={16} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </DashboardLayout>
  );
};

export default AgentOrdersPage;
