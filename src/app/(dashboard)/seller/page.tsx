"use client";

import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/layout/PageHeader';
import StatCard from '@/components/ui/StatCard';
import VerificationBanner from '@/components/layout/VerificationBanner';
import OrderStatusBadge from '@/components/ui/OrderStatusBadge';
import { Store, ShoppingBag, DollarSign, Eye, ArrowRight, Package } from 'lucide-react';
import Link from 'next/link';

const SellerDashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 8,
    activeProducts: 6,
    totalOrders: 24,
    totalRevenue: 45200
  });
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('yesua_user');
    if (storedUser) setUser(JSON.parse(storedUser));

    // Simulated fetch
    setTimeout(() => {
      setRecentOrders([
        { id: 'ORD-2001', buyer: 'Amira Tadesse', amount: 850, status: 'delivered', date: '2024-03-01' },
        { id: 'ORD-2002', buyer: 'Kofi Mensah', amount: 1500, status: 'shipped', date: '2024-03-05' },
        { id: 'ORD-2003', buyer: 'Liya Bekele', amount: 4500, status: 'pending', date: '2024-03-07' },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  // Mock verification status
  const verificationStatus = 'pending'; // In real app, get from user profile

  return (
    <DashboardLayout allowedRoles={['seller']}>
      {/* Verification Banner */}
      <VerificationBanner 
        status={verificationStatus} 
        role="seller" 
        note="We are currently reviewing your documents."
      />

      <PageHeader 
        title={`Welcome, ${user?.full_name?.split(' ')[0] || 'Seller'}`} 
        subtitle="Manage your shop performance and fulfill customer orders."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <StatCard icon={Store} label="Total Products" value={stats.totalProducts} color="blue" />
        <StatCard icon={Package} label="Active Listings" value={stats.activeProducts} color="amber" />
        <StatCard icon={ShoppingBag} label="Total Orders" value={stats.totalOrders} color="green" />
        <StatCard icon={DollarSign} label="Total Revenue" value={`Birr ${stats.totalRevenue.toLocaleString()}`} color="purple" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-gray-50 flex items-center justify-between">
            <h3 className="text-xl font-black text-gray-900 tracking-tight">Incoming Orders</h3>
            <Link href="/dashboard/seller/orders" className="text-sm font-bold text-[#5f230c] hover:underline flex items-center gap-1">
              Manage Orders <ArrowRight size={14} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50/50 text-[10px] font-black uppercase tracking-widest text-gray-400">
                <tr>
                  <th className="px-8 py-4">Order ID</th>
                  <th className="px-8 py-4">Buyer</th>
                  <th className="px-8 py-4">Total</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors group">
                    <td className="px-8 py-5">
                      <p className="font-bold text-gray-900 tracking-tight">{order.id}</p>
                      <p className="text-[10px] text-gray-400 font-medium">{order.date}</p>
                    </td>
                    <td className="px-8 py-5">
                      <span className="font-bold text-gray-700">{order.buyer}</span>
                    </td>
                    <td className="px-8 py-5">
                      <span className="font-black text-gray-900 italic">Birr {order.amount.toLocaleString()}</span>
                    </td>
                    <td className="px-8 py-5">
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td className="px-8 py-5 text-right">
                      <Link 
                        href={`/dashboard/seller/orders/${order.id}`}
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

        {/* Quick Actions */}
        <div className="space-y-6">
          <div className="bg-[#5f230c] rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-xl shadow-[#5f230c]/20">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 blur-3xl rounded-full" />
            <h3 className="text-xl font-black mb-6 relative z-10 leading-tight">Post a new <br />craft item</h3>
            <Link 
              href="/dashboard/seller/products"
              className="inline-flex items-center gap-2 bg-white text-[#5f230c] px-6 py-3 rounded-xl font-black text-sm hover:bg-amber-400 transition-all relative z-10"
            >
              Add Product
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="bg-white rounded-[2.5rem] border border-gray-100 p-8 shadow-sm space-y-4">
            <h3 className="font-black text-gray-900 tracking-tight">Quick Links</h3>
            <div className="grid grid-cols-1 gap-3">
              {[
                { label: 'View Shop Profile', href: '/dashboard/seller/profile', icon: Store, color: 'hover:bg-blue-50 hover:text-blue-600' },
                { label: 'Shop Performance', href: '/dashboard/seller', icon: Eye, color: 'hover:bg-purple-50 hover:text-purple-600' },
              ].map((link) => (
                <Link key={link.label} href={link.href} className={`flex items-center justify-between p-4 bg-gray-50 rounded-2xl transition-colors group ${link.color}`}>
                  <div className="flex items-center gap-3 text-gray-600 group-hover:inherit">
                    <link.icon size={18} />
                    <span className="text-sm font-bold">{link.label}</span>
                  </div>
                  <ArrowRight size={16} className="text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SellerDashboard;
