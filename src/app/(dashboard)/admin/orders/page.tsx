"use client";

import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/layout/PageHeader';
import { ShoppingBag } from 'lucide-react';

const AdminOrdersPage = () => {
  return (
    <DashboardLayout allowedRoles={['admin']}>
      <PageHeader 
        title="Global Orders" 
        subtitle="View and monitor all transactions across the YESUA platform."
      />

      <div className="bg-amber-50 border border-amber-100 p-8 rounded-[2.5rem] flex flex-col items-center text-center space-y-4 mb-10">
        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-amber-500 shadow-sm">
          <ShoppingBag size={32} />
        </div>
        <div className="space-y-1">
          <h3 className="text-xl font-black text-gray-900 leading-tight">Global Orders API in progress</h3>
          <p className="text-amber-700 font-medium max-w-sm mx-auto text-sm leading-relaxed">
            Platform-wide order monitoring is currently under development. Check back soon for full audit capabilities.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden opacity-40 grayscale pointer-events-none">
        <div className="p-8 border-b border-gray-50 bg-gray-50/30">
          <h3 className="text-xl font-black text-gray-900 tracking-tight italic">Upcoming Table Layout</h3>
        </div>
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
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[1, 2, 3, 4, 5].map((i) => (
                <tr key={i}>
                  <td className="px-8 py-6"><div className="h-4 bg-gray-100 rounded w-16" /></td>
                  <td className="px-8 py-6"><div className="h-4 bg-gray-100 rounded w-24" /></td>
                  <td className="px-8 py-6"><div className="h-4 bg-gray-100 rounded w-24" /></td>
                  <td className="px-8 py-6"><div className="h-4 bg-gray-100 rounded w-32" /></td>
                  <td className="px-8 py-6"><div className="h-4 bg-gray-100 rounded w-20" /></td>
                  <td className="px-8 py-6"><div className="h-4 bg-gray-100 rounded w-16" /></td>
                  <td className="px-8 py-6"><div className="h-4 bg-gray-100 rounded w-20" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminOrdersPage;

