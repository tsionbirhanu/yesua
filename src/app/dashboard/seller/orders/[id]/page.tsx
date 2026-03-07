"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";
import OrderStatusBadge from "@/components/ui/OrderStatusBadge";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import {
  ArrowLeft,
  MapPin,
  CreditCard,
  Package,
  User,
  Truck,
  CheckCircle2,
  Clock,
  Phone,
} from "lucide-react";
import Toast, { ToastType } from "@/components/ui/Toast";
import { resolveProductImage } from "@/lib/utils/images";

const SellerOrderDetailPage = () => {
  const { id } = useParams();
  const router = useRouter();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{
    message: string;
    type: ToastType;
  } | null>(null);

  useEffect(() => {
    if (!id) return;
    const token = localStorage.getItem("access_token");
    if (!token) {
      setLoading(false);
      return;
    }
    fetch(`/api/orders/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => {
        if (d.data) {
          const o = d.data;
          setOrder({
            id: o.id,
            date: new Date(o.created_at).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            }),
            status: o.status,
            buyer: {
              name: o.buyer?.full_name ?? "Unknown",
              email: o.buyer?.email ?? "",
              phone: o.buyer?.phone ?? "",
            },
            items: [
              {
                name: o.product?.name ?? "Product",
                price: o.unit_price,
                qty: o.quantity,
                total: o.total_amount,
                image: resolveProductImage(o.product?.images?.[0]),
              },
            ],
            address: o.delivery_address,
            notes: o.delivery_notes,
            payment: o.payment
              ? {
                  method: o.payment.payment_method,
                  status: o.payment.status,
                  amount: o.payment.amount,
                  txId: o.payment.transaction_id ?? "—",
                }
              : {
                  method: "—",
                  status: "pending",
                  amount: o.total_amount,
                  txId: "—",
                },
            timeline: (o.statusHistory ?? []).map((h: any) => ({
              status: h.new_status,
              date: new Date(h.created_at).toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              }),
              done: true,
            })),
          });
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const updateStatus = async (newStatus: string) => {
    setToast({ message: `Updating status to ${newStatus}...`, type: "info" });
    const token = localStorage.getItem("access_token");
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (res.ok) {
        setOrder({ ...order, status: newStatus });
        setToast({
          message: `Order status updated to ${newStatus}`,
          type: "success",
        });
      } else {
        setToast({ message: data.message ?? "Update failed", type: "error" });
      }
    } catch {
      setToast({ message: "Network error. Please try again.", type: "error" });
    }
  };

  if (loading)
    return (
      <DashboardLayout allowedRoles={["seller"]}>
        <LoadingSpinner fullPage />
      </DashboardLayout>
    );

  const steps = ["pending", "confirmed", "shipped", "delivered"];
  const currentStepIndex = steps.indexOf(order.status);

  return (
    <DashboardLayout allowedRoles={["seller"]}>
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-400 hover:text-gray-900 transition-colors font-bold text-sm mb-10">
        <ArrowLeft size={16} />
        Back to orders
      </button>

      <PageHeader
        title={`Order Details`}
        subtitle={`Fulfilling order #${order.id}`}
        action={<OrderStatusBadge status={order.status} />}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          {/* Timeline */}
          <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <h3 className="text-xl font-black text-gray-900 mb-10 tracking-tight">
              Fulfillment Progress
            </h3>
            <div className="relative">
              <div className="absolute top-5 left-6 right-6 h-1 bg-gray-100 -z-10 rounded-full" />
              <div
                className="absolute top-5 left-6 h-1 bg-[#5f230c] -z-10 rounded-full transition-all duration-1000"
                style={{
                  width: `${(currentStepIndex / (steps.length - 1)) * 100}%`,
                }}
              />
              <div className="flex justify-between">
                {steps.map((step, idx) => {
                  const isDone = idx <= currentStepIndex;
                  return (
                    <div
                      key={step}
                      className="flex flex-col items-center text-center">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center border-4 ${
                          isDone
                            ? "bg-[#5f230c] border-[#5f230c] text-white shadow-lg shadow-[#5f230c]/20"
                            : "bg-white border-gray-100 text-gray-300"
                        }`}>
                        {step === "pending" && <Clock size={16} />}
                        {step === "confirmed" && <CheckCircle2 size={16} />}
                        {step === "shipped" && <Truck size={16} />}
                        {step === "delivered" && <Package size={16} />}
                      </div>
                      <p
                        className={`mt-3 text-[10px] font-black uppercase tracking-widest ${isDone ? "text-gray-900" : "text-gray-300"}`}>
                        {step}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Items */}
          <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-gray-50 bg-gray-50/30">
              <h3 className="text-xl font-black text-gray-900 tracking-tight">
                Order Items
              </h3>
            </div>
            <div className="p-8 space-y-8">
              {order.items.map((item: any) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-6">
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-2xl overflow-hidden border border-gray-100 shadow-sm shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-lg font-black text-gray-900 leading-tight mb-1">
                        {item.name}
                      </h4>
                      <p className="text-sm text-gray-400 font-bold italic">
                        Birr {item.price.toLocaleString()} × {item.qty}
                      </p>
                    </div>
                  </div>
                  <p className="text-xl font-black text-[#1a2b4b]">
                    Birr {item.total.toLocaleString()}
                  </p>
                </div>
              ))}
              <div className="pt-8 border-t border-gray-100 flex flex-col items-end">
                <div className="flex items-center gap-10">
                  <span className="text-gray-900 font-black uppercase text-sm tracking-tighter">
                    Total Payout
                  </span>
                  <span className="text-3xl font-black text-[#5f230c] tracking-tighter">
                    Birr {order.payment.amount.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* Buyer Info */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-10">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                  <User size={20} />
                </div>
                <h4 className="font-black text-gray-900">Buyer Information</h4>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="font-black text-[#1a2b4b] leading-tight">
                    {order.buyer.name}
                  </p>
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-gray-500 font-bold">
                      <Phone size={14} className="text-[#5f230c]" />
                      {order.buyer.phone}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 font-bold">
                      <Package size={14} className="text-[#5f230c]" />
                      {order.buyer.email}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-50 text-red-600 rounded-xl flex items-center justify-center">
                  <MapPin size={20} />
                </div>
                <h4 className="font-black text-gray-900">Shipping Address</h4>
              </div>
              <p className="text-sm text-gray-600 font-medium leading-relaxed">
                {order.address}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-4 pt-4">
            {order.status === "pending" && (
              <button
                onClick={() => updateStatus("confirmed")}
                className="w-full h-16 bg-blue-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-blue-600/20 hover:bg-blue-700 hover:scale-[1.02] transition-all flex items-center justify-center gap-3">
                <CheckCircle2 size={20} />
                Confirm Order
              </button>
            )}

            {order.status === "confirmed" && (
              <button
                onClick={() => updateStatus("shipped")}
                className="w-full h-16 bg-indigo-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-indigo-600/20 hover:bg-indigo-700 hover:scale-[1.02] transition-all flex items-center justify-center gap-3">
                <Truck size={20} />
                Mark as Shipped
              </button>
            )}

            {order.status === "shipped" && (
              <button
                onClick={() => updateStatus("delivered")}
                className="w-full h-16 bg-green-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-green-600/20 hover:bg-green-700 hover:scale-[1.02] transition-all flex items-center justify-center gap-3">
                <Package size={20} />
                Mark as Delivered
              </button>
            )}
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

export default SellerOrderDetailPage;
