"use client";

import React, { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import StatusBadge from "@/components/ui/StatusBadge";
import { Search, Eye, Ban, Star, Filter, Package, User } from "lucide-react";
import Toast, { ToastType } from "@/components/ui/Toast";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { resolveProductImage } from "@/lib/utils/images";

const AdminProductsPage = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [deactivateId, setDeactivateId] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    message: string;
    type: ToastType;
  } | null>(null);

  const tabs = [
    { id: "all", label: "All Products" },
    { id: "active", label: "Active" },
    { id: "inactive", label: "Inactive" },
    { id: "featured", label: "Featured" },
  ];

  const fetchProducts = (tab = activeTab, q = search) => {
    setLoading(true);
    const token = localStorage.getItem("access_token");
    const params = new URLSearchParams({ limit: "50" });
    if (tab === "featured") params.set("featured", "true");
    else if (tab !== "all") params.set("status", tab);
    if (q) params.set("search", q);
    fetch(`/api/admin/products?${params}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) =>
        setProducts(
          (d.data ?? []).map((p: any) => ({
            ...p,
            image: resolveProductImage(p.image),
          })),
        ),
      )
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    fetchProducts(tab, search);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    fetchProducts(activeTab, e.target.value);
  };

  const handleDeactivate = async () => {
    if (!deactivateId) return;
    const token = localStorage.getItem("access_token");
    const res = await fetch(`/api/admin/products/${deactivateId}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ is_active: false }),
    });
    if (res.ok) {
      setProducts(
        products.map((p) =>
          p.id === deactivateId
            ? { ...p, status: "inactive", is_active: false }
            : p,
        ),
      );
      setToast({ message: "Product deactivated", type: "success" });
    } else {
      setToast({ message: "Failed to deactivate product", type: "error" });
    }
    setDeactivateId(null);
  };

  const filteredProducts = products;

  return (
    <DashboardLayout allowedRoles={["admin"]}>
      <PageHeader
        title="Product Audit"
        subtitle="Review, feature, or deactivate any product listing on the platform."
      />

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden mb-10">
        <div className="p-8 flex flex-col lg:flex-row items-center justify-between gap-6 border-b border-gray-50 bg-gray-50/30">
          <div className="flex items-center gap-1 bg-white p-1.5 rounded-2xl border border-gray-100 shadow-inner overflow-x-auto w-full lg:w-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-[#5f230c] text-white shadow-lg shadow-[#5f230c]/20"
                    : "text-gray-400 hover:text-gray-900"
                }`}>
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-64">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={16}
            />
            <input
              type="text"
              placeholder="Search items or sellers..."
              value={search}
              onChange={handleSearch}
              className="w-full h-12 pl-11 pr-4 bg-white border border-gray-100 rounded-xl outline-none focus:border-[#5f230c] text-sm font-bold shadow-inner"
            />
          </div>
        </div>

        {loading ? (
          <div className="py-20">
            <LoadingSpinner />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50/50 text-[10px] font-black uppercase tracking-widest text-gray-400">
                <tr>
                  <th className="px-8 py-5">Product</th>
                  <th className="px-8 py-5">Seller</th>
                  <th className="px-8 py-5">Price & Stats</th>
                  <th className="px-8 py-5">Status</th>
                  <th className="px-8 py-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="hover:bg-gray-50 transition-all group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100 border border-gray-100 shadow-sm shrink-0">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <p className="font-black text-gray-900 leading-tight">
                              {product.name}
                            </p>
                            {product.is_featured && (
                              <Star
                                size={12}
                                className="text-amber-400 fill-amber-400"
                              />
                            )}
                          </div>
                          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                            {product.category}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2 text-xs font-bold text-gray-600 bg-gray-50 w-fit px-3 py-1.5 rounded-lg border border-gray-100">
                        <User size={12} className="text-[#5f230c]" />
                        {product.seller}
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="space-y-1">
                        <p className="font-black text-[#1a2b4b]">
                          Birr {product.price.toLocaleString()}
                        </p>
                        <div className="flex items-center gap-3 text-[10px] text-gray-400 font-bold">
                          <span className="flex items-center gap-1">
                            <Eye size={10} /> {product.views}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <StatusBadge status={product.status} />
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          className="p-2.5 bg-gray-50 text-gray-400 rounded-xl hover:bg-gray-900 hover:text-white transition-all shadow-sm active:scale-95"
                          title="View Marketplace Listing">
                          <ExternalLink size={18} />
                        </button>
                        {product.status === "active" && (
                          <button
                            onClick={() => setDeactivateId(product.id)}
                            className="p-2.5 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-sm active:scale-95"
                            title="Deactivate Listing">
                            <Ban size={18} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmDialog
        isOpen={!!deactivateId}
        onClose={() => setDeactivateId(null)}
        onConfirm={handleDeactivate}
        title="Deactivate Listing?"
        message="This product will no longer be visible to buyers. You can reactivate it later from the Audit tab."
        variant="warning"
        confirmLabel="Deactivate"
      />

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

const ExternalLink = ({
  size,
  className = "",
}: {
  size: number;
  className?: string;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}>
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

export default AdminProductsPage;
