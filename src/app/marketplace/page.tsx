"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal, Sparkles } from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/home/Navbar";
import ProductCard from "@/components/products/ProductCard";
import { HomeProduct } from "@/types";

const FALLBACK_IMG = "https://placehold.co/800x800/f5f0eb/94a3b8?text=No+Image";

type SortOption = "popular" | "newest" | "price_asc" | "price_desc" | "rating";

export default function MarketplacePage() {
  const [products, setProducts] = useState<HomeProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState<SortOption>("popular");
  const [featuredOnly, setFeaturedOnly] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams({ page: "1", limit: "80" });
    if (search.trim()) params.set("search", search.trim());
    if (category !== "All") params.set("category", category);
    if (featuredOnly) params.set("is_featured", "true");

    fetch(`/api/products?${params.toString()}`)
      .then(async (r) => {
        const data = await r.json();
        if (!r.ok || !data?.success) {
          throw new Error(data?.error ?? "Failed to load marketplace products");
        }
        const normalized = (data.data ?? []).map((p: HomeProduct) => ({
          ...p,
          images: p.images?.length ? p.images : [FALLBACK_IMG],
          average_rating: p.average_rating ?? 0,
          review_count: p.review_count ?? 0,
          views_count: p.views_count ?? 0,
          quantity: p.quantity ?? 0,
        }));
        setProducts(normalized);
      })
      .catch((err) =>
        setError(
          err instanceof Error ? err.message : "Failed to load products",
        ),
      )
      .finally(() => setLoading(false));
  }, [search, category, featuredOnly]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => set.add(p.category));
    return ["All", ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [products]);

  const visibleProducts = useMemo(() => {
    const list = [...products];
    if (sort === "price_asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price_desc") list.sort((a, b) => b.price - a.price);
    if (sort === "rating")
      list.sort((a, b) => b.average_rating - a.average_rating);
    if (sort === "newest")
      list.sort((a, b) => b.created_at.localeCompare(a.created_at));
    if (sort === "popular")
      list.sort((a, b) => b.review_count - a.review_count);
    return list;
  }, [products, sort]);

  return (
    <div className="min-h-screen bg-[#faf7f4]">
      <Navbar />

      <div className="bg-gradient-to-r from-[#5f230c] to-amber-800 text-white py-10 px-6 pt-28">
        <div className="max-w-7xl mx-auto">
          <p className="text-amber-300 text-xs uppercase tracking-widest font-semibold mb-2">
            Handcrafted with love
          </p>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Ethiopian Artisan Marketplace
          </h1>
          <p className="text-white/70 text-sm max-w-xl">
            Discover authentic handmade products from verified Ethiopian women
            artisans.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="mb-6 rounded-2xl border border-stone-100 bg-white p-4 flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500">
            <SlidersHorizontal size={14} /> Filters
          </div>

          <div className="relative min-w-[220px] flex-1 max-w-xl">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
            />
            <input
              value={search}
              onChange={(e) => {
                setLoading(true);
                setError(null);
                setSearch(e.target.value);
              }}
              placeholder="Search products, sellers, categories..."
              className="w-full pl-9 h-10 bg-stone-50 border border-stone-200 text-sm rounded-xl outline-none"
            />
          </div>

          <select
            value={category}
            onChange={(e) => {
              setLoading(true);
              setError(null);
              setCategory(e.target.value);
            }}
            className="h-10 px-3 rounded-xl border border-stone-200 text-sm bg-white">
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="h-10 px-3 rounded-xl border border-stone-200 text-sm bg-white">
            <option value="popular">Most Popular</option>
            <option value="newest">Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>

          <label className="inline-flex items-center gap-2 text-sm text-stone-600 ml-auto">
            <input
              type="checkbox"
              checked={featuredOnly}
              onChange={(e) => {
                setLoading(true);
                setError(null);
                setFeaturedOnly(e.target.checked);
              }}
              className="accent-[#5f230c]"
            />
            <Sparkles size={14} className="text-amber-500" />
            Featured only
          </label>
        </div>

        {loading && (
          <p className="text-sm text-stone-500">Loading products...</p>
        )}
        {error && <p className="text-sm text-red-600">{error}</p>}

        {!loading && !error && visibleProducts.length === 0 && (
          <div className="rounded-2xl border border-stone-100 bg-white p-8 text-center text-stone-500">
            No products found for the selected filters.
          </div>
        )}

        {!loading && !error && visibleProducts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
