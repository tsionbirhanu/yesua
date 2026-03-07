"use client";

import React, { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";
import {
  Search,
  MapPin,
  ChevronRight,
  UserCheck,
  Package,
  Store,
} from "lucide-react";
import Link from "next/link";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

const AgentSellersPage = () => {
  const [sellers, setSellers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      setLoading(false);
      return;
    }
    fetch("/api/admin/creators?limit=100", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => {
        if (d.data) {
          setSellers(
            d.data.map((s: any) => ({
              id: s.id,
              name: s.full_name,
              shop: s.shop_name ?? "—",
              location: s.location ?? "—",
              verified: s.is_verified,
              products: s.product_count ?? "—",
              image: s.profile_picture ?? "",
            })),
          );
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout allowedRoles={["agent"]}>
      <PageHeader
        title="Managed Sellers"
        subtitle="Artisans currently linked to your agent account."
        action={
          <button className="bg-[#5f230c] text-white font-black px-6 py-3 rounded-xl hover:bg-[#7a2e0f] transition-all shadow-lg active:scale-95 flex items-center gap-2">
            Add New Seller
          </button>
        }
      />

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden mb-10">
        <div className="p-8 bg-gray-50/30 border-b border-gray-50 flex items-center justify-between gap-6">
          <div className="relative flex-1 max-w-md">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={16}
            />
            <input
              type="text"
              placeholder="Search sellers by name or shop..."
              className="w-full h-12 pl-11 pr-4 bg-white border border-gray-100 rounded-xl outline-none focus:border-[#5f230c] text-sm font-bold shadow-inner"
            />
          </div>
          <div className="flex items-center gap-4">
            <p className="text-xs font-black text-gray-400 uppercase tracking-widest hidden sm:block">
              Total: {sellers.length}
            </p>
          </div>
        </div>

        {loading ? (
          <div className="py-20">
            <LoadingSpinner />
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {sellers.map((seller) => (
              <div
                key={seller.id}
                className="p-8 hover:bg-gray-50 transition-all group flex flex-col sm:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-6 w-full sm:w-auto">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden bg-gray-100 border border-gray-100 shadow-sm relative shrink-0">
                    <img
                      src={seller.image}
                      alt={seller.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-black text-gray-900 leading-tight">
                        {seller.name}
                      </h3>
                      {seller.verified && (
                        <UserCheck size={14} className="text-green-500" />
                      )}
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="flex items-center gap-1.5 text-xs text-gray-500 font-bold">
                        <Store size={14} className="text-[#5f230c]" />
                        {seller.shop}
                      </p>
                      <p className="flex items-center gap-1.5 text-xs text-gray-500 font-bold">
                        <MapPin size={14} className="text-[#5f230c]" />
                        {seller.location}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-10 w-full sm:w-auto justify-between sm:justify-start border-t sm:border-0 border-gray-50 pt-6 sm:pt-0">
                  <div className="text-center">
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">
                      Products
                    </p>
                    <div className="flex items-center justify-center gap-1.5 text-lg font-black text-[#1a2b4b]">
                      <Package size={16} className="text-[#5f230c]" />
                      {seller.products}
                    </div>
                  </div>

                  <Link
                    href={`/dashboard/agent/products?seller_id=${seller.id}`}
                    className="flex items-center gap-2 bg-white px-6 py-3 rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:bg-[#5f230c] hover:text-white hover:border-[#5f230c] transition-all font-black text-xs uppercase tracking-widest active:scale-95 group">
                    View Products
                    <ChevronRight
                      size={16}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default AgentSellersPage;
