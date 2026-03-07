"use client";

import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/layout/PageHeader';
import StatCard from '@/components/ui/StatCard';
import { ShoppingBag, Clock, CheckCircle, Heart, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import OrderStatusBadge from '@/components/ui/OrderStatusBadge';

const BuyerDashboard = () => {
  const [stats, setStats] = useState({
    total: 12,
    pending: 2,
    delivered: 8,
    favorites: 15
  });
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulated fetch
    setTimeout(() => {
      setRecentOrders([
        { id: 'ORD-1001', product: 'Handwoven Gabi', amount: 850, status: 'delivered', date: '2024-03-01' },
        { id: 'ORD-1002', product: 'Silver Coptic Cross', amount: 1500, status: 'shipped', date: '2024-03-05' },
        { id: 'ORD-1003', product: 'Traditional Dress', amount: 4500, status: 'pending', date: '2024-03-07' },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <DashboardLayout allowedRoles={['buyer']}>
      <PageHeader 
        title="Hello, Amira" 
        subtitle="Welcome back to your dashboard. Here's what's happening with your orders."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <StatCard icon={ShoppingBag} label="Total Orders" value={stats.total} color="blue" />
        <StatCard icon={Clock} label="Pending Orders" value={stats.pending} color="amber" />
        <StatCard icon={CheckCircle} label="Delivered" value={stats.delivered} color="green" />
        <StatCard icon={Heart} label="Favorites" value={stats.favorites} color="red" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-gray-50 flex items-center justify-between">
            <h3 className="text-xl font-black text-gray-900 tracking-tight">Recent Orders</h3>
            <Link href="/dashboard/buyer/orders" className="text-sm font-bold text-[#5f230c] hover:underline flex items-center gap-1">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50/50 text-[10px] font-black uppercase tracking-widest text-gray-400">
                <tr>
                  <th className="px-8 py-4">Product</th>
                  <th className="px-8 py-4">Amount</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4">Date</th>
                  <th className="px-8 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors group">
                    <td className="px-8 py-5">
                      <p className="font-bold text-gray-900">{order.product}</p>
                      <p className="text-[10px] text-gray-400 font-medium">{order.id}</p>
                    </td>
                    <td className="px-8 py-5">
                      <span className="font-black text-gray-900 italic">ETB {order.amount}</span>
                    </td>
                    <td className="px-8 py-5">
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td className="px-8 py-5 text-gray-500 text-sm font-medium">{order.date}</td>
                    <td className="px-8 py-5 text-right">
                      <Link 
                        href={`/dashboard/buyer/orders/${order.id}`}
                        className="p-2.5 bg-gray-50 text-gray-400 rounded-xl hover:bg-[#5f230c] hover:text-white transition-all inline-block shadow-sm"
                      >
                        <ArrowRight size={18} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-6">
          <div className="bg-[#1a2b4b] rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-xl shadow-blue-900/20">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400/10 blur-3xl rounded-full" />
            <h3 className="text-xl font-black mb-6 relative z-10 leading-tight">Ready to find <br />more treasures?</h3>
            <Link 
              href="/products"
              className="inline-flex items-center gap-2 bg-white text-[#1a2b4b] px-6 py-3 rounded-xl font-black text-sm hover:bg-amber-400 transition-all relative z-10"
            >
              Browse Products
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="bg-white rounded-[2.5rem] border border-gray-100 p-8 shadow-sm space-y-4">
            <h3 className="font-black text-gray-900">Quick Actions</h3>
            <div className="grid grid-cols-1 gap-3">
              <Link href="/dashboard/buyer/favorites" className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-red-50 transition-colors group">
                <div className="flex items-center gap-3 text-gray-600 group-hover:text-red-600">
                  <Heart size={18} />
                  <span className="text-sm font-bold">My Favorites</span>
                </div>
                <ChevronRight size={16} className="text-gray-300" />
              </Link>
              <Link href="/dashboard/buyer/profile" className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-blue-50 transition-colors group">
                <div className="flex items-center gap-3 text-gray-600 group-hover:text-blue-600">
                  <User size={18} />
                  <span className="text-sm font-bold">My Profile</span>
                </div>
                <ChevronRight size={16} className="text-gray-300" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

// Simple ChevronRight for the local link
const ChevronRight = ({ size, className }: { size: number, className: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m9 18 6-6-6-6"/></svg>
);

export default BuyerDashboard;
