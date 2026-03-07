"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Clock, Package } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import ProductCardSkeleton from "@/components/products/ProductCardSkeleton";
import type { HomeProduct, HomePaginatedResponse } from "@/types";

export default function LatestProducts() {
  const [products, setProducts] = useState<HomeProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/products?limit=8&page=1")
      .then((r) => r.json())
      .then((d: HomePaginatedResponse) => {
        if (d.success) setProducts(d.data);
        else setError(d.error ?? "Failed to load products");
      })
      .catch(() => setError("Failed to load products"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Clock size={22} className="text-[#5f230c]" />
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                Just Arrived
              </h2>
            </div>
            <p className="text-gray-500 text-base">
              Fresh listings from our sellers — added recently
            </p>
          </div>
          <Link
            href="/marketplace"
            className="shrink-0 text-sm font-semibold bg-[#5f230c] text-white px-5 py-2.5 rounded-xl hover:bg-[#7a2e0f] transition-colors shadow-sm">
            Browse All Products →
          </Link>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-20 text-gray-400">
            <Package size={48} className="mx-auto mb-4 opacity-40" />
            <p className="text-lg font-medium">Could not load products</p>
            <p className="text-sm">{error}</p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <Package size={48} className="mx-auto mb-4 opacity-30" />
            <p className="text-lg font-medium">No products listed yet</p>
            <p className="text-sm">Be the first to add one!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
