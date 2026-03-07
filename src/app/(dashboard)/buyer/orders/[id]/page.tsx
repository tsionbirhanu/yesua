"use client";

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/layout/PageHeader';
import OrderStatusBadge from '@/components/ui/OrderStatusBadge';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Modal from '@/components/ui/Modal';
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
  Truck
} from 'lucide-react';
import Link from 'next/link';

const OrderDetailPage = () => {
  const { id } = useParams();
  const router = useRouter();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');

  useEffect(() => {
    // Simulated fetch
    setTimeout(() => {
      setOrder({
        id: id || 'ORD-1001',
        date: 'March 01, 2024',
        status: 'delivered',
        items: [
          { name: 'Handwoven Gabi', price: 850, qty: 1, total: 850, image: 'https://images.unsplash.com/photo-1590736912183-7d6182522406?w=200' }
        ],
        address: 'Bole Sub-city, Addis Ababa, Edna Mall Area, House 456',
        notes: 'Please leave at the front gate.',
        payment: { method: 'Telebirr', status: 'completed', amount: 850, txId: 'TX-99887766' },
        timeline: [
          { status: 'pending', date: 'Mar 1, 09:00', done: true },
          { status: 'confirmed', date: 'Mar 1, 14:30', done: true },
          { status: 'shipped', date: 'Mar 2, 10:15', done: true },
          { status: 'delivered', date: 'Mar 3, 16:40', done: true },
        ]
      });
      setLoading(false);
    }, 1000);
  }, [id]);

  if (loading) return <DashboardLayout allowedRoles={['buyer']}><LoadingSpinner fullPage /></DashboardLayout>;

  const steps = ['pending', 'confirmed', 'shipped', 'delivered'];
  const currentStepIndex = steps.indexOf(order.status);

  return (
    <DashboardLayout allowedRoles={['buyer']}>
      <button 
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-400 hover:text-gray-900 transition-colors font-bold text-sm mb-10"
      >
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
            <h3 className="text-xl font-black text-gray-900 mb-10 tracking-tight">Order Timeline</h3>
            <div className="relative">
              <div className="absolute top-5 left-6 right-6 h-1 bg-gray-100 -z-10 rounded-full" />
              <div 
                className="absolute top-5 left-6 h-1 bg-[#5f230c] -z-10 rounded-full transition-all duration-1000" 
                style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
              />
              <div className="flex justify-between">
                {steps.map((step, idx) => {
                  const isDone = idx <= currentStepIndex;
                  const isCurrent = idx === currentStepIndex;
                  return (
                    <div key={step} className="flex flex-col items-center text-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 ${
                        isDone ? 'bg-[#5f230c] border-[#5f230c] text-white shadow-lg shadow-[#5f230c]/20' : 'bg-white border-gray-100 text-gray-300'
                      }`}>
                        {step === 'pending' && <Clock size={16} />}
                        {step === 'confirmed' && <CheckCircle2 size={16} />}
                        {step === 'shipped' && <Truck size={16} />}
                        {step === 'delivered' && <Package size={16} />}
                      </div>
                      <p className={`mt-3 text-[10px] font-black uppercase tracking-widest ${isDone ? 'text-gray-900' : 'text-gray-300'}`}>
                        {step}
                      </p>
                      <p className="text-[10px] text-gray-400 font-bold mt-1">
                        {order.timeline.find((t: any) => t.status === step)?.date || '---'}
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
              <h3 className="text-xl font-black text-gray-900 tracking-tight">Products</h3>
            </div>
            <div className="p-8 space-y-8">
              {order.items.map((item: any) => (
                <div key={item.name} className="flex items-center justify-between gap-6">
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-2xl overflow-hidden border border-gray-100 shadow-sm shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="text-lg font-black text-gray-900 leading-tight mb-1">{item.name}</h4>
                      <p className="text-sm text-gray-400 font-bold italic">Birr {item.price.toLocaleString()} × {item.qty}</p>
                    </div>
                  </div>
                  <p className="text-xl font-black text-[#1a2b4b]">Birr {item.total.toLocaleString()}</p>
                </div>
              ))}
              <div className="pt-8 border-t border-gray-100 flex flex-col items-end gap-3">
                <div className="flex items-center gap-10">
                  <span className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">Subtotal</span>
                  <span className="font-black text-gray-900">Birr {order.payment.amount.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-10">
                  <span className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">Shipping</span>
                  <span className="font-black text-green-600 text-sm">FREE</span>
                </div>
                <div className="flex items-center gap-10 mt-2">
                  <span className="text-gray-900 font-black uppercase text-sm tracking-tighter">Total Paid</span>
                  <span className="text-3xl font-black text-[#5f230c] tracking-tighter">Birr {order.payment.amount.toLocaleString()}</span>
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
                <p className="text-sm text-gray-600 font-medium leading-relaxed">{order.address}</p>
                {order.notes && (
                  <p className="text-xs text-amber-600 bg-amber-50 p-3 rounded-xl border border-amber-100">
                    <span className="font-black uppercase text-[8px] block mb-1">Note to courier:</span>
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
                <h4 className="font-black text-gray-900">Payment Information</h4>
              </div>
              <div className="bg-gray-50 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400 font-bold uppercase">Method</span>
                  <span className="text-sm text-gray-900 font-black">{order.payment.method}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400 font-bold uppercase">Transaction ID</span>
                  <span className="text-[10px] text-gray-900 font-mono font-bold">{order.payment.txId}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400 font-bold uppercase">Status</span>
                  <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-black uppercase tracking-wider">{order.payment.status}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-4 pt-4">
            {order.status === 'delivered' && (
              <button 
                onClick={() => setReviewModalOpen(true)}
                className="w-full h-16 bg-[#5f230c] text-white rounded-2xl font-black text-lg shadow-xl shadow-[#5f230c]/20 hover:bg-[#7a2e0f] hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
              >
                <Star size={20} />
                Leave a Review
              </button>
            )}
            
            {order.status === 'pending' && (
              <button 
                className="w-full h-16 bg-white text-red-500 border-2 border-red-50 rounded-2xl font-black text-lg hover:bg-red-50 hover:border-red-100 transition-all flex items-center justify-center gap-3"
              >
                <XCircle size={20} />
                Cancel Order
              </button>
            )}

            <button className="w-full h-16 bg-gray-50 text-gray-500 rounded-2xl font-black text-lg hover:bg-gray-100 transition-all flex items-center justify-center gap-3 border-2 border-transparent">
              <MessageSquare size={20} />
              Need Help?
            </button>
          </div>
        </div>
      </div>

      {/* Review Modal */}
      <Modal 
        isOpen={reviewModalOpen} 
        onClose={() => setReviewModalOpen(false)} 
        title="Write a Review"
        size="md"
      >
        <div className="space-y-8 py-4">
          <div className="text-center space-y-4">
            <p className="text-gray-500 font-bold">How was your experience with this item?</p>
            <div className="flex justify-center gap-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <button 
                  key={star} 
                  onClick={() => setRating(star)}
                  className={`p-2 transition-transform hover:scale-125 ${rating >= star ? 'text-amber-400' : 'text-gray-200'}`}
                >
                  <Star size={40} fill={rating >= star ? 'currentColor' : 'none'} strokeWidth={1.5} />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">Your Review</label>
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

