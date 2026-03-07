"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";
import OrderStatusBadge from "@/components/ui/OrderStatusBadge";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import Modal from "@/components/ui/Modal";
import {
  ArrowLeft,
  MapPin,
  CreditCard,
  Package,
  Star,
  MessageSquare,
  XCircle,
  CheckCircle2,
  Clock,
  Truck,
} from "lucide-react";
import Link from "next/link";
import { resolveProductImage } from "@/lib/utils/images";

const OrderDetailPage = () => {
  const { id } = useParams();
  const router = useRouter();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [cancelling, setCancelling] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [cancelModal, setCancelModal] = useState(false);
  const [actionError, setActionError] = useState("");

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
            cancelled_reason: o.cancelled_reason,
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

  const handleCancel = async () => {
    setCancelling(true);
    setActionError("");
    const token = localStorage.getItem("access_token");
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status: "cancelled",
          cancelled_reason: cancelReason || "Cancelled by buyer",
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setOrder({
          ...order,
          status: "cancelled",
          cancelled_reason: cancelReason || "Cancelled by buyer",
        });
        setCancelModal(false);
      } else {
        setActionError(data.message ?? "Failed to cancel order");
      }
    } catch {
      setActionError("Network error. Please try again.");
    } finally {
      setCancelling(false);
    }
  };

  if (loading)
    return (
      <DashboardLayout allowedRoles={["buyer"]}>
        <LoadingSpinner fullPage />
      </DashboardLayout>
    );

  const steps = ["pending", "confirmed", "shipped", "delivered"];
  const currentStepIndex = steps.indexOf(order.status);

  return (
    <DashboardLayout allowedRoles={["buyer"]}>
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-400 hover:text-gray-900 transition-colors font-bold text-sm mb-10">
        <ArrowLeft size={16} />
        Back to orders
      </button>

      <PageHeader
        title={`Order Details`}
        subtitle={`Viewing information for order #${order.id}`}
        action={<OrderStatusBadge status={order.status} />}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          {/* Timeline */}
          <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <h3 className="text-xl font-black text-gray-900 mb-10 tracking-tight">
              Order Timeline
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
                  const isCurrent = idx === currentStepIndex;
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
                      <p className="text-[10px] text-gray-400 font-bold mt-1">
                        {order.timeline.find((t: any) => t.status === step)
                          ?.date || "---"}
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
                Products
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
              <div className="pt-8 border-t border-gray-100 flex flex-col items-end gap-3">
                <div className="flex items-center gap-10">
                  <span className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">
                    Subtotal
                  </span>
                  <span className="font-black text-gray-900">
                    Birr {order.payment.amount.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center gap-10">
                  <span className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">
                    Shipping
                  </span>
                  <span className="font-black text-green-600 text-sm">
                    FREE
                  </span>
                </div>
                <div className="flex items-center gap-10 mt-2">
                  <span className="text-gray-900 font-black uppercase text-sm tracking-tighter">
                    Total Paid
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
          {/* Delivery & Payment Info */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-10">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-50 text-red-600 rounded-xl flex items-center justify-center">
                  <MapPin size={20} />
                </div>
                <h4 className="font-black text-gray-900">Delivery Address</h4>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-gray-600 font-medium leading-relaxed">
                  {order.address}
                </p>
                {order.notes && (
                  <p className="text-xs text-amber-600 bg-amber-50 p-3 rounded-xl border border-amber-100">
                    <span className="font-black uppercase text-[8px] block mb-1">
                      Note to courier:
                    </span>
                    {order.notes}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                  <CreditCard size={20} />
                </div>
                <h4 className="font-black text-gray-900">
                  Payment Information
                </h4>
              </div>
              <div className="bg-gray-50 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400 font-bold uppercase">
                    Method
                  </span>
                  <span className="text-sm text-gray-900 font-black">
                    {order.payment.method}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400 font-bold uppercase">
                    Transaction ID
                  </span>
                  <span className="text-[10px] text-gray-900 font-mono font-bold">
                    {order.payment.txId}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400 font-bold uppercase">
                    Status
                  </span>
                  <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-black uppercase tracking-wider">
                    {order.payment.status}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-4 pt-4">
            {order.status === "delivered" && (
              <button
                onClick={() => setReviewModalOpen(true)}
                className="w-full h-16 bg-[#5f230c] text-white rounded-2xl font-black text-lg shadow-xl shadow-[#5f230c]/20 hover:bg-[#7a2e0f] hover:scale-[1.02] transition-all flex items-center justify-center gap-3">
                <Star size={20} />
                Leave a Review
              </button>
            )}

            {order.status === "pending" && (
              <button
                onClick={() => setCancelModal(true)}
                className="w-full h-16 bg-white text-red-500 border-2 border-red-50 rounded-2xl font-black text-lg hover:bg-red-50 hover:border-red-100 transition-all flex items-center justify-center gap-3">
                <XCircle size={20} />
                Cancel Order
              </button>
            )}

            {order.status === "cancelled" && order.cancelled_reason && (
              <div className="bg-red-50 border border-red-100 rounded-2xl p-4 text-sm text-red-700">
                <p className="font-black text-xs uppercase tracking-widest mb-1">
                  Cancellation Reason
                </p>
                {order.cancelled_reason}
              </div>
            )}

            <button className="w-full h-16 bg-gray-50 text-gray-500 rounded-2xl font-black text-lg hover:bg-gray-100 transition-all flex items-center justify-center gap-3 border-2 border-transparent">
              <MessageSquare size={20} />
              Need Help?
            </button>
          </div>
        </div>
      </div>

      {/* Cancel Modal */}
      {cancelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 space-y-6">
            <h3 className="text-xl font-black text-gray-900">
              Cancel this order?
            </h3>
            <p className="text-gray-500 text-sm">
              Please tell us why you want to cancel. This helps the seller
              improve.
            </p>
            <textarea
              rows={3}
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              placeholder="Reason for cancellation (optional)"
              className="w-full border border-gray-200 rounded-2xl px-4 py-3 text-sm outline-none focus:border-red-400 resize-none"
            />
            {actionError && (
              <p className="text-sm text-red-600 bg-red-50 rounded-xl px-4 py-2">
                {actionError}
              </p>
            )}
            <div className="flex gap-3">
              <button
                onClick={() => setCancelModal(false)}
                className="flex-1 border border-gray-200 text-gray-600 font-bold py-3 rounded-xl hover:bg-gray-50 transition-colors">
                Keep Order
              </button>
              <button
                onClick={handleCancel}
                disabled={cancelling}
                className="flex-1 bg-red-500 text-white font-bold py-3 rounded-xl hover:bg-red-600 transition-colors disabled:opacity-60">
                {cancelling ? "Cancelling..." : "Yes, Cancel"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Review Modal */}
      <Modal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        title="Write a Review"
        size="md">
        <div className="space-y-8 py-4">
          <div className="text-center space-y-4">
            <p className="text-gray-500 font-bold">
              How was your experience with this item?
            </p>
            <div className="flex justify-center gap-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className={`p-2 transition-transform hover:scale-125 ${rating >= star ? "text-amber-400" : "text-gray-200"}`}>
                  <Star
                    size={40}
                    fill={rating >= star ? "currentColor" : "none"}
                    strokeWidth={1.5}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">
              Your Review
            </label>
            <textarea
              rows={4}
              className="w-full bg-gray-50 border-2 border-transparent rounded-[2rem] p-6 outline-none focus:border-[#5f230c] focus:bg-white transition-all font-bold text-sm resize-none"
              placeholder="Tell us what you liked (or didn't)..."
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
            />
          </div>

          <button className="w-full h-16 bg-[#5f230c] text-white rounded-2xl font-black text-lg shadow-xl shadow-[#5f230c]/20 hover:bg-[#7a2e0f] transition-all">
            Submit Review
          </button>
        </div>
      </Modal>
    </DashboardLayout>
  );
};

export default OrderDetailPage;
