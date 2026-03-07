"use client";

import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/layout/PageHeader';
import ProductCard from '@/components/products/ProductCard';
import EmptyState from '@/components/ui/EmptyState';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { Heart, Search, Grid, List } from 'lucide-react';

const FavoritesPage = () => {
  const [favorites, setFavorites] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulated fetch
    setTimeout(() => {
      setFavorites([
        { id: '1001', name: 'Handwoven Gabi', price: 850, category: 'Textiles', images: ['https://images.unsplash.com/photo-1590736912183-7d6182522406?w=400'], average_rating: 4.8, review_count: 24, views_count: 156, is_featured: true, quantity: 12 },
        { id: '1011', name: 'Silver Coptic Cross', price: 1500, category: 'Jewelry', images: ['https://images.unsplash.com/photo-1611085510592-710bb0af5aa0?w=400'], average_rating: 4.9, review_count: 18, views_count: 312, is_featured: false, quantity: 5 },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <DashboardLayout allowedRoles={['buyer']}>
      <PageHeader 
        title="My Favorites" 
        subtitle="Items you've saved for later. Your personal collection of handmade treasures."
      />

      <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
        <div className="relative flex-1 max-w-md w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search your favorites..." 
            className="w-full h-14 pl-12 pr-6 bg-white border border-gray-100 rounded-2xl outline-none focus:border-[#5f230c] shadow-sm font-bold text-sm"
          />
        </div>
        <div className="flex items-center gap-3 bg-white p-1.5 rounded-2xl border border-gray-100 shadow-sm">
          <button className="w-11 h-11 flex items-center justify-center bg-[#5f230c] text-white rounded-xl shadow-lg shadow-[#5f230c]/20 transition-all">
            <Grid size={18} />
          </button>
          <button className="w-11 h-11 flex items-center justify-center text-gray-400 hover:text-gray-900 transition-colors">
            <List size={18} />
          </button>
        </div>
      </div>

      {loading ? (
        <div className="py-20"><LoadingSpinner /></div>
      ) : favorites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {favorites.map((product) => (
            <div key={product.id} className="relative group">
              <ProductCard product={product} />
              <button 
                className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-xl text-red-500 shadow-xl flex items-center justify-center hover:bg-red-500 hover:text-white transition-all transform hover:scale-110 active:scale-95"
                title="Remove from favorites"
              >
                <Heart size={18} fill="currentColor" />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState 
          icon={Heart}
          title="Your favorites is empty"
          description="Save items you love and they'll show up here for easy shopping later."
          action={{ label: 'Explore Products', href: '/products' }}
        />
      )}
    </DashboardLayout>
  );
};

export default FavoritesPage;

