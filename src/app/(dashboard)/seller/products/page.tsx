"use client";

import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/layout/PageHeader';
import { Search, Plus, MoreVertical, Edit2, Trash2, Eye, EyeOff, Package } from 'lucide-react';
import Link from 'next/link';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import StatusBadge from '@/components/ui/StatusBadge';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import Toast, { ToastType } from '@/components/ui/Toast';

const SellerProductsPage = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);

  useEffect(() => {
    // Simulated fetch
    setTimeout(() => {
      setProducts([
        { id: '1001', name: 'Handwoven Gabi', price: 850, category: 'Textiles', status: 'active', views: 243, quantity: 12, image: 'https://images.unsplash.com/photo-1590736912183-7d6182522406?w=200' },
        { id: '1002', name: 'Habesha Kemis', price: 1200, category: 'Textiles', status: 'active', views: 389, quantity: 7, image: 'https://images.unsplash.com/photo-1515377662630-cd037d80674c?w=200' },
        { id: '1003', name: 'Cotton Scarf', price: 350, category: 'Textiles', status: 'inactive', views: 112, quantity: 25, image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=200' },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const handleDelete = () => {
    if (!deleteId) return;
    setProducts(products.filter(p => p.id !== deleteId));
    setToast({ message: "Product deleted successfully", type: 'success' });
    setDeleteId(null);
  };

  const toggleStatus = (id: string) => {
    setProducts(products.map(p => 
      p.id === id ? { ...p, status: p.status === 'active' ? 'inactive' : 'active' } : p
    ));
    setToast({ message: "Status updated", type: 'success' });
  };

  return (
    <DashboardLayout allowedRoles={['seller']}>
      <PageHeader 
        title="My Products" 
        subtitle="List and manage your handmade items. Keep your inventory up to date."
        action={
          <button className="bg-[#5f230c] text-white font-black px-6 py-3 rounded-xl hover:bg-[#7a2e0f] transition-all shadow-lg active:scale-95 flex items-center gap-2">
            <Plus size={20} />
            Post New Item
          </button>
        }
      />

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden mb-10">
        <div className="p-8 bg-gray-50/30 border-b border-gray-50 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="relative flex-1 max-w-md w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Search products by name..." 
              className="w-full h-12 pl-11 pr-4 bg-white border border-gray-100 rounded-xl outline-none focus:border-[#5f230c] text-sm font-bold shadow-inner"
            />
          </div>
          <div className="flex items-center gap-4">
            <select className="h-12 px-4 bg-white border border-gray-100 rounded-xl outline-none focus:border-[#5f230c] text-sm font-bold shadow-inner">
              <option>All Categories</option>
              <option>Textiles</option>
              <option>Jewelry</option>
              <option>Pottery</option>
            </select>
          </div>
        </div>

        {loading ? <div className="py-20"><LoadingSpinner /></div> : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50/50 text-[10px] font-black uppercase tracking-widest text-gray-400">
                <tr>
                  <th className="px-8 py-5">Product</th>
                  <th className="px-8 py-5">Category</th>
                  <th className="px-8 py-5">Price</th>
                  <th className="px-8 py-5">Quantity</th>
                  <th className="px-8 py-5">Status</th>
                  <th className="px-8 py-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50/80 transition-all group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100 border border-gray-100 shadow-sm shrink-0">
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <div className="space-y-1">
                          <p className="font-black text-gray-900 leading-tight">{product.name}</p>
                          <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                            <Eye size={12} /> {product.views} views
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-xs font-bold text-gray-500">{product.category}</span>
                    </td>
                    <td className="px-8 py-6">
                      <span className="font-black text-[#1a2b4b]">Birr {product.price.toLocaleString()}</span>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-1.5">
                        <Package size={14} className="text-[#5f230c]" />
                        <span className={`text-sm font-black ${product.quantity < 5 ? 'text-red-500' : 'text-gray-900'}`}>{product.quantity}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <StatusBadge status={product.status} />
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => toggleStatus(product.id)}
                          className={`p-2.5 rounded-xl transition-all shadow-sm active:scale-95 ${product.status === 'active' ? 'bg-amber-50 text-amber-600 hover:bg-amber-600 hover:text-white' : 'bg-green-50 text-green-600 hover:bg-green-600 hover:text-white'}`}
                          title={product.status === 'active' ? 'Deactivate' : 'Activate'}
                        >
                          {product.status === 'active' ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                        <button className="p-2.5 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm active:scale-95" title="Edit">
                          <Edit2 size={18} />
                        </button>
                        <button 
                          onClick={() => setDeleteId(product.id)}
                          className="p-2.5 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-sm active:scale-95" 
                          title="Delete"
                        >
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
        message="Are you sure you want to remove this item? This action cannot be undone."
        variant="danger"
        confirmLabel="Delete"
      />

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </DashboardLayout>
  );
};

export default SellerProductsPage;

