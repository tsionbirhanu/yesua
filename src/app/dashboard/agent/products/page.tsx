"use client";

import React, { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  Package,
  User,
} from "lucide-react";
import Link from "next/link";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import StatusBadge from "@/components/ui/StatusBadge";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Toast, { ToastType } from "@/components/ui/Toast";
import { resolveProductImage } from "@/lib/utils/images";

const AgentProductsPage = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    message: string;
    type: ToastType;
  } | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      setLoading(false);
      return;
    }
    fetch("/api/products", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((d) => {
        if (d.data) {
          setProducts(
            d.data.map((p: any) => ({
              id: p.id,
              name: p.name,
              seller: p.seller?.full_name ?? p.seller?.shop_name ?? "—",
              price: p.price,
              category: p.category,
              status: p.is_active ? "active" : "inactive",
              views: p.views_count ?? 0,
              quantity: p.quantity,
              image: resolveProductImage(p.images?.[0]),
            })),
          );
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async () => {
    if (!deleteId) return;
    const token = localStorage.getItem("access_token");
    const res = await fetch(`/api/products/${deleteId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      setProducts(products.filter((p) => p.id !== deleteId));
      setToast({ message: "Product deleted successfully", type: "success" });
    } else {
      setToast({ message: "Failed to delete product", type: "error" });
    }
    setDeleteId(null);
  };

  const toggleStatus = async (id: string) => {
    const product = products.find((p) => p.id === id);
    if (!product) return;
    const newActive = product.status !== "active";
    const token = localStorage.getItem("access_token");
    const res = await fetch(`/api/products/${id}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ is_active: newActive }),
    });
    if (res.ok) {
      setProducts(
        products.map((p) =>
          p.id === id ? { ...p, status: newActive ? "active" : "inactive" } : p,
        ),
      );
      setToast({
        message: `Product ${newActive ? "activated" : "deactivated"}`,
        type: "success",
      });
    } else {
      setToast({ message: "Failed to update status", type: "error" });
    }
  };

  return (
    <DashboardLayout allowedRoles={["agent"]}>
      <PageHeader
        title="Agent Inventory"
        subtitle="Manage product listings across all your registered artisans."
        action={
          <button className="bg-[#5f230c] text-white font-black px-6 py-3 rounded-xl hover:bg-[#7a2e0f] transition-all shadow-lg active:scale-95 flex items-center gap-2">
            <Plus size={20} />
            Post on behalf of Seller
          </button>
        }
      />

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden mb-10">
        <div className="p-8 bg-gray-50/30 border-b border-gray-50 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="relative flex-1 max-w-md w-full">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={16}
            />
            <input
              type="text"
              placeholder="Search products or sellers..."
              className="w-full h-12 pl-11 pr-4 bg-white border border-gray-100 rounded-xl outline-none focus:border-[#5f230c] text-sm font-bold shadow-inner"
            />
          </div>
          <div className="flex items-center gap-4">
            <select className="h-12 px-4 bg-white border border-gray-100 rounded-xl outline-none focus:border-[#5f230c] text-sm font-bold shadow-inner">
              <option>All Sellers</option>
              <option>Fatima Ali</option>
              <option>Tigist Haile</option>
            </select>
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
                  <th className="px-8 py-5">Price</th>
                  <th className="px-8 py-5">Status</th>
                  <th className="px-8 py-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {products.map((product) => (
                  <tr
                    key={product.id}
                    className="hover:bg-gray-50/80 transition-all group">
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
                          <p className="font-black text-gray-900 leading-tight">
                            {product.name}
                          </p>
                          <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                            <Package size={12} /> {product.quantity} in stock
                          </div>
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
                      <span className="font-black text-[#1a2b4b]">
                        Birr {product.price.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <StatusBadge status={product.status} />
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => toggleStatus(product.id)}
                          className={`p-2.5 rounded-xl transition-all shadow-sm active:scale-95 ${product.status === "active" ? "bg-amber-50 text-amber-600 hover:bg-amber-600 hover:text-white" : "bg-green-50 text-green-600 hover:bg-green-600 hover:text-white"}`}>
                          {product.status === "active" ? (
                            <EyeOff size={18} />
                          ) : (
                            <Eye size={18} />
                          )}
                        </button>
                        <button className="p-2.5 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm active:scale-95">
                          <Edit2 size={18} />
                        </button>
                        <button
                          onClick={() => setDeleteId(product.id)}
                          className="p-2.5 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-sm active:scale-95">
                          <Trash2 size={18} />
                        </button>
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
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Product?"
        message="This product will be removed from the marketplace. Are you sure?"
        variant="danger"
        confirmLabel="Delete"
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

export default AgentProductsPage;
