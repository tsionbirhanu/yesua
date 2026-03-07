"use client";

import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/layout/PageHeader';
import StatCard from '@/components/ui/StatCard';
import { Wallet, TrendingUp, Calendar, ArrowUpRight, DollarSign } from 'lucide-react';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

const AgentEarningsPage = () => {
  const [loading, setLoading] = useState(true);
  const [earnings, setEarnings] = useState<any[]>([]);

  useEffect(() => {
    // Simulated fetch
    setTimeout(() => {
      setEarnings([
        { id: 'ORD-3001', product: 'Handwoven Gabi', sale: 1200, commission: 120, date: 'Mar 01, 2024' },
        { id: 'ORD-3002', product: 'Clay Jebena', sale: 380, commission: 38, date: 'Mar 05, 2024' },
        { id: 'ORD-3004', product: 'Silver Necklace', sale: 2500, commission: 250, date: 'Mar 06, 2024' },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <DashboardLayout allowedRoles={['agent']}>
      <PageHeader 
        title="Earnings & Commissions" 
        subtitle="Track your income from managed sellers and monitor your commission history."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <StatCard icon={Wallet} label="Total Earned" value="Birr 8,400" color="green" />
        <StatCard icon={TrendingUp} label="This Month" value="Birr 1,240" color="blue" />
        <StatCard icon={Calendar} label="Last Month" value="Birr 2,100" color="purple" />
      </div>

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden mb-10">
        <div className="p-8 border-b border-gray-50 bg-gray-50/30">
          <h3 className="text-xl font-black text-gray-900 tracking-tight">Commission History</h3>
        </div>
        
        {loading ? <div className="py-20"><LoadingSpinner /></div> : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-[10px] font-black uppercase tracking-widest text-gray-400">
                <tr>
                  <th className="px-8 py-5">Order Reference</th>
                  <th className="px-8 py-5">Product Sold</th>
                  <th className="px-8 py-5">Sale Amount</th>
                  <th className="px-8 py-5">Your Commission (10%)</th>
                  <th className="px-8 py-5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {earnings.map((row) => (
                  <tr key={row.id} className="hover:bg-gray-50/80 transition-all group">
                    <td className="px-8 py-6">
                      <span className="font-bold text-gray-400 text-xs">{row.id}</span>
                    </td>
                    <td className="px-8 py-6">
                      <p className="font-black text-gray-900 leading-tight">{row.product}</p>
                    </td>
                    <td className="px-8 py-6">
                      <span className="font-bold text-gray-600">Birr {row.sale.toLocaleString()}</span>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-1.5 text-green-600 font-black italic text-lg">
                        <ArrowUpRight size={16} />
                        Birr {row.commission.toLocaleString()}
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-xs text-gray-500 font-bold">{row.date}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="bg-[#1a2b4b] p-10 rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl shadow-blue-900/10">
        <div className="space-y-4 text-center md:text-left">
          <h4 className="text-2xl font-black tracking-tight flex items-center justify-center md:justify-start gap-3">
            <div className="p-2 bg-blue-500/20 rounded-xl text-blue-400"><DollarSign size={24} /></div>
            Payment Schedule
          </h4>
          <p className="text-blue-200 text-sm font-medium leading-relaxed max-w-lg">
            Commissions are processed and sent to your registered account every Friday. Ensure your payment details are up to date in your profile.
          </p>
        </div>
        <button className="bg-white text-[#1a2b4b] font-black px-10 py-4 rounded-2xl hover:bg-amber-400 transition-all shadow-xl shadow-white/10 active:scale-95 text-sm uppercase tracking-widest">
          Update Payout Method
        </button>
      </div>
    </DashboardLayout>
  );
};

export default AgentEarningsPage;

