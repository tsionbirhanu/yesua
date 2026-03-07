"use client";

import React, { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";
import OrderStatusBadge from "@/components/ui/OrderStatusBadge";
import EmptyState from "@/components/ui/EmptyState";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { ShoppingBag, ChevronRight, Search, Filter } from "lucide-react";
import Link from "next/link";
import { resolveProductImage } from "@/lib/utils/images";

const BuyerOrdersPage = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const tabs = [
    { id: "all", label: "All Orders" },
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
              name: o.product?.name ?? "Unknown Product",
              image: resolveProductImage(o.product?.images?.[0]),
              qty: o.quantity,
              total: o.total_amount,
              status: o.status,
              date: new Date(o.created_at).toLocaleDateString("en-US", {
                year: "numeric",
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

  const filteredOrders =
    activeTab === "all" ? orders : orders.filter((o) => o.status === activeTab);

  return (
    <DashboardLayout allowedRoles={["buyer"]}>
      <PageHeader
        title="My Orders"
        subtitle="Track and manage all your purchases from YESUA artisans."
      />

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden mb-10">
        <div className="p-4 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 border-b border-gray-50 bg-gray-50/30">
          {/* Tabs */}
          <div className="flex items-center gap-1 bg-white p-1.5 rounded-2xl border border-gray-100 shadow-inner overflow-x-auto w-full md:w-auto">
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

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={16}
              />
              <input
                type="text"
                placeholder="Search orders..."
                className="w-full h-12 pl-11 pr-4 bg-white border border-gray-100 rounded-xl outline-none focus:border-[#5f230c] text-sm font-bold"
              />
            </div>
            <button className="h-12 w-12 flex items-center justify-center bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-[#5f230c] transition-colors">
              <Filter size={18} />
            </button>
          </div>
        </div>

        {loading ? (
          <div className="py-20">
            <LoadingSpinner />
          </div>
        ) : filteredOrders.length > 0 ? (
          <div className="divide-y divide-gray-50">
            {filteredOrders.map((order) => (
              <div
                key={order.id}
                className="p-8 hover:bg-gray-50 transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 group">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden bg-gray-100 border border-gray-100 shadow-sm shrink-0">
                    <img
                      src={order.image}
                      alt={order.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                        {order.id}
                      </span>
                      <OrderStatusBadge status={order.status} />
                    </div>
                    <h3 className="text-lg font-black text-gray-900 leading-tight">
                      {order.name}
                    </h3>
                    <p className="text-xs text-gray-500 font-bold">
                      Qty: {order.qty} • Ordered on {order.date}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-10 w-full sm:w-auto justify-between sm:justify-start pt-6 sm:pt-0 border-t sm:border-0 border-gray-50">
                  <div className="text-right">
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">
                      Total Amount
                    </p>
                    <p className="text-xl font-black text-[#1a2b4b]">
                      Birr {order.total.toLocaleString()}
                    </p>
                  </div>
                  <Link
                    href={`/dashboard/buyer/orders/${order.id}`}
                    className="flex items-center gap-2 bg-white px-6 py-3 rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:bg-[#5f230c] hover:text-white hover:border-[#5f230c] transition-all font-black text-xs uppercase tracking-widest active:scale-95">
                    Details
                    <ChevronRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20">
            <EmptyState
              icon={ShoppingBag}
              title="No orders found"
              description={
                activeTab === "all"
                  ? "You haven't placed any orders yet. Explore our beautiful handmade collection!"
                  : `No ${activeTab} orders found.`
              }
              action={
                activeTab === "all"
                  ? { label: "Start Shopping", href: "/products" }
                  : undefined
              }
            />
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default BuyerOrdersPage;
