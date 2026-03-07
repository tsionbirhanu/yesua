"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  Star,
  Heart,
  Package,
  SlidersHorizontal,
  ChevronDown,
  CheckCircle,
  X,
  Sparkles,
  ArrowUpDown,
  Grid2x2,
  AlignJustify,
  MapPin,
  ShoppingCart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Footer from "@/components/Footer";

// ── Mock Data ────────────────────────────────────────────────────────────────
const CATEGORIES = [
  "All",
  "Crochet",
  "Gabi",
  "Handmade Jewelry",
  "Traditional Dress - Women",
  "Traditional Dress - Men",
  "Handmade Bags",
  "Ethiopian Coffee Sets",
  "Woven Baskets",
];

const SORT_OPTIONS = [
  { label: "Most Popular", value: "popular" },
  { label: "Newest", value: "newest" },
  { label: "Price: Low → High", value: "price_asc" },
  { label: "Price: High → Low", value: "price_desc" },
  { label: "Top Rated", value: "rating" },
];

export const PRODUCTS = [
  // Textiles ─────────────────────────────────────────────────────
  {
    id: "1001",
    name: "Ethiopian Handwoven Gabi",
    seller: "Fatima Ali",
    sellerId: "31",
    price: 850,
    cat: "Gabi",
    rating: 5,
    reviews: 18,
    featured: true,
    bg: "from-amber-100 to-amber-200",
    inStock: true,
  },
  {
    id: "1002",
    name: "Traditional Habesha Kemis",
    seller: "Fatima Ali",
    sellerId: "31",
    price: 1200,
    cat: "Traditional Dress - Women",
    rating: 5,
    reviews: 24,
    featured: true,
    bg: "from-orange-100 to-rose-100",
    inStock: true,
  },
  {
    id: "1003",
    name: "Handwoven Cotton Scarf",
    seller: "Fatima Ali",
    sellerId: "31",
    price: 350,
    cat: "Gabi",
    rating: 4,
    reviews: 12,
    featured: false,
    bg: "from-teal-50 to-emerald-100",
    inStock: true,
  },
  {
    id: "1004",
    name: "Netela Shawl — White & Gold",
    seller: "Fatima Ali",
    sellerId: "31",
    price: 450,
    cat: "Gabi",
    rating: 5,
    reviews: 9,
    featured: false,
    bg: "from-neutral-100 to-amber-50",
    inStock: true,
  },
  {
    id: "1005",
    name: "Hand-Embroidered Table Runner",
    seller: "Fatima Ali",
    sellerId: "31",
    price: 280,
    cat: "Crochet",
    rating: 4,
    reviews: 7,
    featured: false,
    bg: "from-stone-100 to-amber-50",
    inStock: false,
  },
  // Jewelry ──────────────────────────────────────────────────────
  {
    id: "1011",
    name: "Silver Coptic Cross Necklace",
    seller: "Fatima Ali",
    sellerId: "31",
    price: 1500,
    cat: "Handmade Jewelry",
    rating: 5,
    reviews: 31,
    featured: true,
    bg: "from-stone-100 to-stone-200",
    inStock: true,
  },
  {
    id: "1012",
    name: "Amber Bead Drop Earrings",
    seller: "Fatima Ali",
    sellerId: "31",
    price: 320,
    cat: "Handmade Jewelry",
    rating: 4,
    reviews: 12,
    featured: false,
    bg: "from-yellow-100 to-amber-100",
    inStock: true,
  },
  {
    id: "1013",
    name: "Handmade Beaded Necklace Set",
    seller: "Fatima Ali",
    sellerId: "31",
    price: 480,
    cat: "Handmade Jewelry",
    rating: 4,
    reviews: 15,
    featured: false,
    bg: "from-pink-50 to-rose-100",
    inStock: true,
  },
  {
    id: "1014",
    name: "Gold-Plated Ethiopian Anklet",
    seller: "Fatima Ali",
    sellerId: "31",
    price: 650,
    cat: "Handmade Jewelry",
    rating: 4,
    reviews: 9,
    featured: false,
    bg: "from-yellow-50 to-amber-100",
    inStock: true,
  },
  {
    id: "1015",
    name: "Handmade Silver Cuff Bracelet",
    seller: "Fatima Ali",
    sellerId: "31",
    price: 720,
    cat: "Handmade Jewelry",
    rating: 5,
    reviews: 22,
    featured: true,
    bg: "from-stone-100 to-slate-100",
    inStock: true,
  },
  // Pottery ──────────────────────────────────────────────────────
  {
    id: "1021",
    name: "Traditional Jebena (Coffee Pot)",
    seller: "Tigist Haile",
    sellerId: "32",
    price: 380,
    cat: "Ethiopian Coffee Sets",
    rating: 5,
    reviews: 42,
    featured: true,
    bg: "from-stone-200 to-amber-100",
    inStock: true,
  },
  {
    id: "1022",
    name: "Hand-Painted Clay Vase",
    seller: "Tigist Haile",
    sellerId: "32",
    price: 560,
    cat: "Ethiopian Coffee Sets",
    rating: 5,
    reviews: 28,
    featured: true,
    bg: "from-amber-50 to-orange-100",
    inStock: true,
  },
  {
    id: "1023",
    name: "Decorative Clay Bowl Set",
    seller: "Tigist Haile",
    sellerId: "32",
    price: 750,
    cat: "Ethiopian Coffee Sets",
    rating: 4,
    reviews: 14,
    featured: false,
    bg: "from-stone-100 to-stone-200",
    inStock: true,
  },
  {
    id: "1024",
    name: "Earthen Coffee Cup Set (6 pcs)",
    seller: "Tigist Haile",
    sellerId: "32",
    price: 420,
    cat: "Ethiopian Coffee Sets",
    rating: 4,
    reviews: 20,
    featured: false,
    bg: "from-amber-50 to-amber-100",
    inStock: true,
  },
  {
    id: "1025",
    name: "Clay Incense Burner (Meketera)",
    seller: "Tigist Haile",
    sellerId: "32",
    price: 240,
    cat: "Ethiopian Coffee Sets",
    rating: 4,
    reviews: 9,
    featured: false,
    bg: "from-stone-50 to-amber-50",
    inStock: true,
  },
  // Basketry ─────────────────────────────────────────────────────
  {
    id: "1031",
    name: "Large Mesob Dining Basket",
    seller: "Tigist Haile",
    sellerId: "32",
    price: 650,
    cat: "Woven Baskets",
    rating: 5,
    reviews: 35,
    featured: true,
    bg: "from-lime-100 to-emerald-100",
    inStock: true,
  },
  {
    id: "1032",
    name: "Colorful Injera Basket",
    seller: "Tigist Haile",
    sellerId: "32",
    price: 280,
    cat: "Woven Baskets",
    rating: 4,
    reviews: 16,
    featured: false,
    bg: "from-green-50 to-lime-100",
    inStock: true,
  },
  {
    id: "1033",
    name: "Wall Hanging Woven Basket",
    seller: "Tigist Haile",
    sellerId: "32",
    price: 420,
    cat: "Woven Baskets",
    rating: 4,
    reviews: 20,
    featured: false,
    bg: "from-amber-50 to-lime-50",
    inStock: true,
  },
  {
    id: "1034",
    name: "Small Storage Basket Set (3 pcs)",
    seller: "Tigist Haile",
    sellerId: "32",
    price: 360,
    cat: "Woven Baskets",
    rating: 4,
    reviews: 24,
    featured: false,
    bg: "from-emerald-50 to-green-100",
    inStock: true,
  },
  {
    id: "1035",
    name: "Hand-Woven Serving Tray",
    seller: "Tigist Haile",
    sellerId: "32",
    price: 190,
    cat: "Woven Baskets",
    rating: 4,
    reviews: 8,
    featured: false,
    bg: "from-amber-50 to-yellow-100",
    inStock: true,
  },
  // Leather Goods ────────────────────────────────────────────────
  {
    id: "1041",
    name: "Full-Grain Leather Handbag",
    seller: "Mekdes Worku",
    sellerId: "33",
    price: 1800,
    cat: "Handmade Bags",
    rating: 5,
    reviews: 63,
    featured: true,
    bg: "from-stone-300 to-amber-200",
    inStock: true,
  },
  {
    id: "1042",
    name: "Traditional Hand-Stitched Belt",
    seller: "Mekdes Worku",
    sellerId: "33",
    price: 480,
    cat: "Handmade Bags",
    rating: 4,
    reviews: 17,
    featured: false,
    bg: "from-amber-200 to-stone-200",
    inStock: true,
  },
  {
    id: "1043",
    name: "Handmade Leather Sandals",
    seller: "Mekdes Worku",
    sellerId: "33",
    price: 920,
    cat: "Handmade Bags",
    rating: 5,
    reviews: 44,
    featured: true,
    bg: "from-amber-300 to-stone-200",
    inStock: true,
  },
  {
    id: "1044",
    name: "Hand-Stitched Leather Wallet",
    seller: "Mekdes Worku",
    sellerId: "33",
    price: 650,
    cat: "Handmade Bags",
    rating: 4,
    reviews: 26,
    featured: false,
    bg: "from-stone-200 to-amber-100",
    inStock: true,
  },
  {
    id: "1045",
    name: "Leather Document Portfolio",
    seller: "Mekdes Worku",
    sellerId: "33",
    price: 1100,
    cat: "Handmade Bags",
    rating: 4,
    reviews: 19,
    featured: false,
    bg: "from-stone-100 to-stone-300",
    inStock: false,
  },
  // Art & Paintings ──────────────────────────────────────────────
  {
    id: "1051",
    name: "St. George & Dragon Painting",
    seller: "Mekdes Worku",
    sellerId: "33",
    price: 2500,
    cat: "Crochet",
    rating: 5,
    reviews: 78,
    featured: true,
    bg: "from-rose-100 to-pink-100",
    inStock: true,
  },
  {
    id: "1052",
    name: "Coffee Ceremony Scene Painting",
    seller: "Mekdes Worku",
    sellerId: "33",
    price: 3200,
    cat: "Crochet",
    rating: 5,
    reviews: 90,
    featured: true,
    bg: "from-amber-100 to-orange-100",
    inStock: true,
  },
  {
    id: "1053",
    name: "Abstract Addis Abeba Cityscape",
    seller: "Mekdes Worku",
    sellerId: "33",
    price: 1800,
    cat: "Crochet",
    rating: 5,
    reviews: 34,
    featured: false,
    bg: "from-blue-100 to-indigo-100",
    inStock: true,
  },
  {
    id: "1054",
    name: "Ethiopian Icon Miniatures Set",
    seller: "Mekdes Worku",
    sellerId: "33",
    price: 1400,
    cat: "Crochet",
    rating: 5,
    reviews: 42,
    featured: false,
    bg: "from-yellow-100 to-amber-50",
    inStock: true,
  },
  {
    id: "1055",
    name: "Merkato Market Scene Painting",
    seller: "Mekdes Worku",
    sellerId: "33",
    price: 2100,
    cat: "Crochet",
    rating: 4,
    reviews: 27,
    featured: false,
    bg: "from-orange-50 to-amber-100",
    inStock: true,
  },
  // Home Decor ───────────────────────────────────────────────────
  {
    id: "1061",
    name: "Hand-Woven Wool Wall Tapestry",
    seller: "Hana Solomon",
    sellerId: "34",
    price: 950,
    cat: "Woven Baskets",
    rating: 5,
    reviews: 30,
    featured: true,
    bg: "from-purple-100 to-violet-100",
    inStock: true,
  },
  {
    id: "1062",
    name: "Embroidered Throw Pillow Covers",
    seller: "Hana Solomon",
    sellerId: "34",
    price: 680,
    cat: "Woven Baskets",
    rating: 4,
    reviews: 19,
    featured: false,
    bg: "from-stone-50 to-teal-50",
    inStock: true,
  },
  {
    id: "1063",
    name: "Olive Wood Candle Holder Set",
    seller: "Hana Solomon",
    sellerId: "34",
    price: 420,
    cat: "Woven Baskets",
    rating: 4,
    reviews: 14,
    featured: false,
    bg: "from-amber-100 to-yellow-100",
    inStock: true,
  },
  {
    id: "1064",
    name: "Batik Cotton Tablecloth",
    seller: "Hana Solomon",
    sellerId: "34",
    price: 550,
    cat: "Woven Baskets",
    rating: 4,
    reviews: 8,
    featured: false,
    bg: "from-orange-50 to-amber-100",
    inStock: true,
  },
  {
    id: "1065",
    name: "Natural Cotton Macrame Hanging",
    seller: "Hana Solomon",
    sellerId: "34",
    price: 380,
    cat: "Woven Baskets",
    rating: 4,
    reviews: 15,
    featured: false,
    bg: "from-stone-100 to-amber-50",
    inStock: true,
  },
  // Food & Spices ────────────────────────────────────────────────
  {
    id: "1071",
    name: "Organic Berbere Spice Blend 500g",
    seller: "Hana Solomon",
    sellerId: "34",
    price: 180,
    cat: "Ethiopian Coffee Sets",
    rating: 5,
    reviews: 68,
    featured: true,
    bg: "from-red-100 to-orange-100",
    inStock: true,
  },
  {
    id: "1072",
    name: "Mitmita Hot Spice Blend 200g",
    seller: "Hana Solomon",
    sellerId: "34",
    price: 120,
    cat: "Ethiopian Coffee Sets",
    rating: 4,
    reviews: 31,
    featured: false,
    bg: "from-red-50 to-rose-100",
    inStock: true,
  },
  {
    id: "1073",
    name: "Wild Ethiopian Forest Honey 1kg",
    seller: "Hana Solomon",
    sellerId: "34",
    price: 650,
    cat: "Ethiopian Coffee Sets",
    rating: 5,
    reviews: 54,
    featured: true,
    bg: "from-yellow-100 to-amber-100",
    inStock: true,
  },
  {
    id: "1074",
    name: "Yirgacheffe Single-Origin Coffee",
    seller: "Hana Solomon",
    sellerId: "34",
    price: 480,
    cat: "Ethiopian Coffee Sets",
    rating: 5,
    reviews: 92,
    featured: true,
    bg: "from-amber-100 to-orange-50",
    inStock: true,
  },
  {
    id: "1075",
    name: "Niter Kibbeh Spiced Butter 400g",
    seller: "Hana Solomon",
    sellerId: "34",
    price: 220,
    cat: "Ethiopian Coffee Sets",
    rating: 4,
    reviews: 29,
    featured: false,
    bg: "from-yellow-50 to-amber-50",
    inStock: true,
  },
];

function StarRow({
  rating,
  count,
  size = 13,
}: {
  rating: number;
  count?: number;
  size?: number;
}) {
  return (
    <div className="flex items-center gap-1">
      <span className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            size={size}
            className={
              i <= rating ? "fill-amber-400 text-amber-400" : "text-stone-200"
            }
          />
        ))}
      </span>
      {count !== undefined && (
        <span className="text-xs text-stone-400">({count})</span>
      )}
    </div>
  );
}

export default function MarketplacePage() {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("popular");
  const [sortOpen, setSortOpen] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [grid, setGrid] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];
    if (cat !== "All") list = list.filter((p) => p.cat === cat);
    if (search)
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.seller.toLowerCase().includes(search.toLowerCase()),
      );
    if (minPrice) list = list.filter((p) => p.price >= Number(minPrice));
    if (maxPrice) list = list.filter((p) => p.price <= Number(maxPrice));
    if (featuredOnly) list = list.filter((p) => p.featured);

    if (sort === "price_asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price_desc") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    if (sort === "newest") list.sort((a, b) => b.id.localeCompare(a.id));
    if (sort === "popular") list.sort((a, b) => b.reviews - a.reviews);
    return list;
  }, [cat, search, sort, minPrice, maxPrice, featuredOnly]);

  function toggleSave(id: string) {
    setSaved((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  const currentSortLabel =
    SORT_OPTIONS.find((o) => o.value === sort)?.label ?? "Sort";

  // ── Sidebar content ─────────────────────────────────────────────────────
  const SidebarFilters = () => (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold text-stone-600 uppercase tracking-wider mb-3">
          Category
        </p>
        <div className="space-y-1">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`w-full text-left text-sm px-3 py-1.5 rounded-lg transition-colors ${
                cat === c
                  ? "bg-[#5f230c] text-white font-medium"
                  : "text-stone-600 hover:bg-stone-100"
              }`}>
              {c}
            </button>
          ))}
        </div>
      </div>
      <Separator />
      <div>
        <p className="text-xs font-bold text-stone-600 uppercase tracking-wider mb-3">
          Price Range (ETB)
        </p>
        <div className="flex gap-2">
          <Input
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="h-8 text-xs border-stone-200"
          />
          <Input
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="h-8 text-xs border-stone-200"
          />
        </div>
        {(minPrice || maxPrice) && (
          <button
            onClick={() => {
              setMinPrice("");
              setMaxPrice("");
            }}
            className="text-xs text-[#5f230c] mt-2 hover:underline">
            Clear price filter
          </button>
        )}
      </div>
      <Separator />
      <div className="space-y-2.5">
        <p className="text-xs font-bold text-stone-600 uppercase tracking-wider mb-3">
          Filter By
        </p>
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={featuredOnly}
            onChange={(e) => setFeaturedOnly(e.target.checked)}
            className="accent-[#5f230c] w-4 h-4 rounded"
          />
          <span className="text-sm text-stone-600 flex items-center gap-1.5">
            <Sparkles size={13} className="text-amber-500" /> Featured items
            only
          </span>
        </label>
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={verifiedOnly}
            onChange={(e) => setVerifiedOnly(e.target.checked)}
            className="accent-[#5f230c] w-4 h-4 rounded"
          />
          <span className="text-sm text-stone-600 flex items-center gap-1.5">
            <CheckCircle size={13} className="text-emerald-500" /> Verified
            sellers only
          </span>
        </label>
      </div>
      {(cat !== "All" ||
        search ||
        minPrice ||
        maxPrice ||
        featuredOnly ||
        verifiedOnly) && (
        <>
          <Separator />
          <button
            onClick={() => {
              setCat("All");
              setSearch("");
              setMinPrice("");
              setMaxPrice("");
              setFeaturedOnly(false);
              setVerifiedOnly(false);
            }}
            className="w-full flex items-center justify-center gap-1 text-xs text-red-500 hover:underline">
            <X size={12} /> Clear all filters
          </button>
        </>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#faf7f4]">
      {/* ── Top Nav ── */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-stone-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 bg-[#5f230c] rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">YA</span>
            </div>
            <span className="font-bold text-[#5f230c] text-sm hidden sm:block">
              YESUA
            </span>
          </Link>
          {/* Search */}
          <div className="relative flex-1 max-w-xl">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
            />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products, sellers, categories…"
              className="pl-9 h-9 bg-stone-50 border-stone-200 text-sm rounded-full"
            />
          </div>
          <div className="ml-auto flex items-center gap-3 shrink-0">
            <Link
              href="/about"
              className="text-sm text-stone-600 hover:text-[#5f230c] font-medium hidden md:block">
              About
            </Link>
            <Link href="/login">
              <Button
                variant="outline"
                size="sm"
                className="rounded-full text-xs border-stone-300 h-8">
                Login
              </Button>
            </Link>
            <Link href="/register">
              <Button
                size="sm"
                className="rounded-full bg-[#5f230c] text-white text-xs h-8 hover:bg-[#7a2e0f]">
                Register
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Page hero strip ── */}
      <div className="bg-gradient-to-r from-[#5f230c] to-amber-800 text-white py-10 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-amber-300 text-xs uppercase tracking-widest font-semibold mb-2">
            Handcrafted with love
          </p>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Ethiopian Artisan Marketplace
          </h1>
          <p className="text-white/70 text-sm max-w-xl">
            Discover authentic handmade products from verified Ethiopian women
            artisans across 8 craft categories.
          </p>
          {/* Stats */}
          <div className="flex flex-wrap gap-6 mt-5 text-sm">
            {[
              ["40+", "Products"],
              ["4", "Verified Sellers"],
              ["8", "Categories"],
              ["4.9★", "Avg Rating"],
            ].map(([v, l]) => (
              <div key={l}>
                <span className="font-bold text-amber-300">{v}</span>
                <span className="text-white/60 ml-1">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main layout ── */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Controls bar */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          {/* Mobile filter toggle */}
          <Button
            size="sm"
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden border-stone-300 gap-1.5 h-8 text-xs">
            <SlidersHorizontal size={13} /> Filters
            {(cat !== "All" || featuredOnly || verifiedOnly) && (
              <span className="bg-[#5f230c] text-white text-[9px] px-1.5 rounded-full font-bold">
                •
              </span>
            )}
          </Button>

          {/* Category pills (desktop) */}
          <div className="hidden lg:flex items-center gap-2 flex-wrap flex-1">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                  cat === c
                    ? "bg-[#5f230c] text-white"
                    : "bg-white text-stone-600 border border-stone-200 hover:border-[#5f230c] hover:text-[#5f230c]"
                }`}>
                {c}
              </button>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-2 shrink-0">
            <p className="text-xs text-stone-400 hidden sm:block">
              {filtered.length} products
            </p>
            {/* Sort */}
            <div className="relative">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setSortOpen(!sortOpen)}
                className="border-stone-200 gap-1.5 h-8 text-xs pr-2">
                <ArrowUpDown size={12} /> {currentSortLabel}{" "}
                <ChevronDown size={12} />
              </Button>
              {sortOpen && (
                <div className="absolute right-0 top-full mt-1 bg-white rounded-xl shadow-lg ring-1 ring-stone-200 z-20 min-w-[180px] overflow-hidden">
                  {SORT_OPTIONS.map((o) => (
                    <button
                      key={o.value}
                      onClick={() => {
                        setSort(o.value);
                        setSortOpen(false);
                      }}
                      className={`block w-full text-left px-4 py-2.5 text-xs hover:bg-stone-50 transition-colors ${sort === o.value ? "text-[#5f230c] font-semibold" : "text-stone-700"}`}>
                      {o.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {/* Grid / List toggle */}
            <div className="flex items-center border border-stone-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setGrid("grid")}
                className={`p-1.5 ${grid === "grid" ? "bg-[#5f230c] text-white" : "text-stone-400 hover:bg-stone-50"}`}>
                <Grid2x2 size={14} />
              </button>
              <button
                onClick={() => setGrid("list")}
                className={`p-1.5 ${grid === "list" ? "bg-[#5f230c] text-white" : "text-stone-400 hover:bg-stone-50"}`}>
                <AlignJustify size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile filters panel */}
        {showFilters && (
          <div className="lg:hidden bg-white rounded-xl ring-1 ring-stone-200 shadow-sm p-5 mb-5">
            <SidebarFilters />
          </div>
        )}

        <div className="flex gap-6">
          {/* ── Desktop Sidebar ── */}
          <aside className="hidden lg:block w-52 shrink-0">
            <div className="bg-white rounded-xl ring-1 ring-stone-200 shadow-sm p-5 sticky top-24">
              <SidebarFilters />
            </div>
          </aside>

          {/* ── Product Grid ── */}
          <div className="flex-1 min-w-0">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-stone-400">
                <Package size={48} className="mb-4 opacity-30" />
                <p className="text-lg font-medium">No products found</p>
                <p className="text-sm mt-1">
                  Try adjusting your filters or search term
                </p>
                <Button
                  size="sm"
                  className="mt-4 bg-[#5f230c] text-white"
                  onClick={() => {
                    setCat("All");
                    setSearch("");
                    setMinPrice("");
                    setMaxPrice("");
                    setFeaturedOnly(false);
                  }}>
                  Clear Filters
                </Button>
              </div>
            ) : grid === "grid" ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
                {filtered.map((p) => (
                  <Card
                    key={p.id}
                    className="bg-white border-0 ring-1 ring-stone-200 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 overflow-hidden group">
                    {/* Image area */}
                    <div
                      className={`relative h-44 bg-gradient-to-br ${p.bg} flex items-center justify-center`}>
                      <Package size={36} className="text-stone-300" />
                      {p.featured && (
                        <Badge className="absolute top-2 left-2 bg-amber-400 text-[#5f230c] text-[10px] font-bold px-1.5 py-0.5 border-0">
                          <Sparkles size={9} className="mr-0.5" /> Featured
                        </Badge>
                      )}
                      {!p.inStock && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-t-xl">
                          <span className="bg-black/70 text-white text-[11px] font-medium px-2 py-0.5 rounded">
                            Out of Stock
                          </span>
                        </div>
                      )}
                      <button
                        onClick={() => toggleSave(p.id)}
                        className="absolute top-2 right-2 h-7 w-7 bg-white/85 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                        <Heart
                          size={13}
                          className={
                            saved.has(p.id)
                              ? "fill-rose-500 text-rose-500"
                              : "text-stone-400"
                          }
                        />
                      </button>
                    </div>
                    <CardContent className="py-3 px-3">
                      <span className="text-[10px] text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded font-medium">
                        {p.cat}
                      </span>
                      <Link href={`/marketplace/${p.id}`}>
                        <p className="text-sm font-semibold text-stone-800 mt-1.5 leading-tight hover:text-[#5f230c] transition-colors line-clamp-2">
                          {p.name}
                        </p>
                      </Link>
                      <Link
                        href={`/sellers/${p.sellerId}`}
                        className="text-xs text-stone-400 hover:text-[#5f230c] transition-colors block mt-0.5">
                        {p.seller}
                      </Link>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-base font-bold text-[#5f230c]">
                          {p.price.toLocaleString()} ETB
                        </span>
                        <StarRow
                          rating={p.rating}
                          count={p.reviews}
                          size={11}
                        />
                      </div>
                      <Button
                        asChild
                        size="sm"
                        className="w-full mt-2.5 h-7 bg-[#5f230c] hover:bg-[#7a2e0f] text-white text-xs gap-1">
                        <Link href={`/marketplace/${p.id}`}>
                          <ShoppingCart size={11} /> View Product
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              /* List view */
              <div className="space-y-3">
                {filtered.map((p) => (
                  <Card
                    key={p.id}
                    className="bg-white border-0 ring-1 ring-stone-200 shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="flex items-center gap-4 py-4">
                      <div
                        className={`h-20 w-20 shrink-0 rounded-xl bg-gradient-to-br ${p.bg} flex items-center justify-center`}>
                        <Package size={24} className="text-stone-300" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-[10px] text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded font-medium">
                            {p.cat}
                          </span>
                          {p.featured && (
                            <span className="text-[10px] text-[#5f230c] bg-orange-50 px-1.5 py-0.5 rounded font-medium">
                              Featured
                            </span>
                          )}
                        </div>
                        <Link href={`/marketplace/${p.id}`}>
                          <p className="font-semibold text-stone-800 hover:text-[#5f230c] transition-colors">
                            {p.name}
                          </p>
                        </Link>
                        <Link
                          href={`/sellers/${p.sellerId}`}
                          className="text-sm text-stone-400 hover:text-[#5f230c]">
                          {p.seller}
                        </Link>
                        <StarRow
                          rating={p.rating}
                          count={p.reviews}
                          size={12}
                        />
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-xl font-bold text-[#5f230c]">
                          {p.price.toLocaleString()}
                        </p>
                        <p className="text-xs text-stone-400">ETB</p>
                        <Button
                          asChild
                          size="sm"
                          className="mt-2 bg-[#5f230c] text-white text-xs h-8 gap-1">
                          <Link href={`/marketplace/${p.id}`}>View</Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

