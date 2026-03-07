"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Star,
  Heart,
  ShoppingCart,
  Package,
  ChevronRight,
  CheckCircle,
  Truck,
  RotateCcw,
  Shield,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import Footer from "@/components/Footer";
import { PRODUCTS } from "@/app/marketplace/page";

// ── Sellers reference (inline subset) ────────────────────────────────────────
const SELLERS = [
  {
    id: "31",
    name: "Fatima Ali",
    shop: "Fatima Handcraft Studio",
    location: "Addis Ababa, Bole",
    rating: 4.9,
    totalSales: 1240,
    verified: true,
    avatar: "FA",
    bg: "from-amber-200 to-amber-300",
  },
  {
    id: "32",
    name: "Tigist Haile",
    shop: "Tigist Clay & Weave",
    location: "Bahir Dar, Amhara",
    rating: 4.8,
    totalSales: 620,
    verified: true,
    avatar: "TH",
    bg: "from-stone-200 to-stone-300",
  },
  {
    id: "33",
    name: "Mekdes Worku",
    shop: "Mekdes Leather & Art",
    location: "Gondar, Amhara",
    rating: 4.9,
    totalSales: 890,
    verified: true,
    avatar: "MW",
    bg: "from-rose-200 to-pink-200",
  },
  {
    id: "34",
    name: "Hana Solomon",
    shop: "Hana Home & Spice",
    location: "Dire Dawa",
    rating: 4.7,
    totalSales: 340,
    verified: false,
    avatar: "HS",
    bg: "from-orange-200 to-amber-200",
  },
];

// ── Mock reviews ─────────────────────────────────────────────────────────────
const REVIEWS = [
  {
    id: 1,
    author: "Sara Bekele",
    avatar: "SB",
    rating: 5,
    date: "Nov 12, 2024",
    text: "Absolutely stunning quality. Even better than the photos. The craftsmanship is incredible — I can feel the love and skill put into every detail. Will definitely order again!",
  },
  {
    id: 2,
    author: "Kidist Alemu",
    avatar: "KA",
    rating: 5,
    date: "Nov 5, 2024",
    text: "Received as a gift for my mother and she was absolutely thrilled. The packaging was also beautiful. Fast delivery to Addis Ababa and everything arrived in perfect condition.",
  },
  {
    id: 3,
    author: "Yonas Tesfaye",
    avatar: "YT",
    rating: 4,
    date: "Oct 28, 2024",
    text: "Great quality product. The colors are vivid and true to the listing. Took about 5 days to arrive which is reasonable. Slight packaging could be improved for fragile items.",
  },
  {
    id: 4,
    author: "Meron G.",
    avatar: "MG",
    rating: 5,
    date: "Oct 14, 2024",
    text: "Beautifully handcrafted. Supporting local Ethiopian artisans feels wonderful and the product exceeded my expectations. The detail work is remarkable.",
  },
];

function StarRow({
  rating,
  count,
  size = 14,
}: {
  rating: number;
  count?: number;
  size?: number;
}) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={
            i <= rating ? "fill-amber-400 text-amber-400" : "text-stone-200"
          }
        />
      ))}
      {count !== undefined && (
        <span className="text-sm text-stone-500 ml-1">({count} reviews)</span>
      )}
    </div>
  );
}

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find((p) => p.id === id) ?? PRODUCTS[0];
  const seller = SELLERS.find((s) => s.id === product.sellerId) ?? SELLERS[0];
  const related = PRODUCTS.filter(
    (p) => p.cat === product.cat && p.id !== product.id,
  ).slice(0, 4);

  const [qty, setQty] = useState(1);
  const [saved, setSaved] = useState(false);
  const [activeImg, setActiveImg] = useState(0);
  const [addedCart, setAddedCart] = useState(false);

  function handleAddCart() {
    setAddedCart(true);
    setTimeout(() => setAddedCart(false), 2000);
  }

  // Gallery placeholder tiles (same gradient, slight variant)
  const gallery = [product.bg, product.bg, product.bg, product.bg];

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
          <div className="ml-auto flex items-center gap-3">
            <Link
              href="/marketplace"
              className="text-sm text-stone-600 hover:text-[#5f230c] font-medium hidden sm:block">
              Marketplace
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

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* ── Breadcrumb ── */}
        <nav className="flex items-center gap-1.5 text-xs text-stone-400 mb-6">
          <Link href="/" className="hover:text-[#5f230c]">
            Home
          </Link>
          <ChevronRight size={12} />
          <Link href="/marketplace" className="hover:text-[#5f230c]">
            Marketplace
          </Link>
          <ChevronRight size={12} />
          <span className="text-[#5f230c] font-medium">{product.cat}</span>
          <ChevronRight size={12} />
          <span className="text-stone-600 truncate max-w-[200px]">
            {product.name}
          </span>
        </nav>

        <Link
          href="/marketplace"
          className="inline-flex items-center gap-1.5 text-sm text-stone-500 hover:text-[#5f230c] mb-4 transition-colors">
          <ArrowLeft size={14} /> Back to marketplace
        </Link>

        {/* ── Main product section ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
          {/* Left — Image gallery */}
          <div className="space-y-3">
            <div
              className={`w-full aspect-square rounded-2xl bg-gradient-to-br ${gallery[activeImg]} flex items-center justify-center relative overflow-hidden shadow-md`}>
              <Package size={80} className="text-stone-300" />
              {product.featured && (
                <Badge className="absolute top-4 left-4 bg-amber-400 text-[#5f230c] font-bold border-0">
                  Featured
                </Badge>
              )}
            </div>
            <div className="flex gap-2">
              {gallery.map((g, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`w-16 h-16 rounded-xl bg-gradient-to-br ${g} flex items-center justify-center border-2 transition-colors ${
                    activeImg === i ? "border-[#5f230c]" : "border-transparent"
                  }`}>
                  <Package size={20} className="text-stone-300" />
                </button>
              ))}
            </div>
          </div>

          {/* Right — Product info */}
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-1 rounded w-fit mb-3">
              {product.cat}
            </span>
            <h1 className="text-2xl md:text-3xl font-bold text-stone-900 leading-tight mb-2">
              {product.name}
            </h1>

            {/* Seller */}
            <div className="flex items-center gap-2 mb-3">
              <Link
                href={`/sellers/${product.sellerId}`}
                className="text-sm text-[#5f230c] font-medium hover:underline">
                by {product.seller}
              </Link>
              {seller.verified && (
                <CheckCircle size={14} className="text-emerald-500" />
              )}
              <span className="text-xs text-stone-400">·</span>
              <MapPin size={12} className="text-stone-400" />
              <span className="text-xs text-stone-400">{seller.location}</span>
            </div>

            <StarRow
              rating={product.rating}
              count={product.reviews}
              size={16}
            />

            <Separator className="my-4" />

            {/* Price */}
            <div className="mb-5">
              <span className="text-4xl font-bold text-[#5f230c]">
                {product.price.toLocaleString()}
              </span>
              <span className="text-lg text-stone-500 ml-1">ETB</span>
              {product.inStock ? (
                <p className="text-sm text-emerald-600 font-medium mt-1 flex items-center gap-1">
                  <CheckCircle size={13} /> In stock — ready to ship
                </p>
              ) : (
                <p className="text-sm text-red-500 font-medium mt-1">
                  Out of stock
                </p>
              )}
            </div>

            {/* Quantity */}
            {product.inStock && (
              <div className="flex items-center gap-3 mb-5">
                <span className="text-sm text-stone-600 font-medium">
                  Quantity:
                </span>
                <div className="flex items-center border border-stone-200 rounded-full overflow-hidden">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="px-3 py-1.5 hover:bg-stone-100 transition-colors">
                    <Minus size={14} />
                  </button>
                  <span className="px-4 text-sm font-semibold min-w-[32px] text-center">
                    {qty}
                  </span>
                  <button
                    onClick={() => setQty((q) => Math.min(10, q + 1))}
                    className="px-3 py-1.5 hover:bg-stone-100 transition-colors">
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            )}

            {/* CTAs */}
            <div className="flex gap-3 mb-6">
              <Button
                onClick={handleAddCart}
                disabled={!product.inStock}
                className={`flex-1 h-12 text-sm font-semibold gap-2 ${addedCart ? "bg-emerald-600 hover:bg-emerald-700" : "bg-[#5f230c] hover:bg-[#7a2e0f]"} text-white`}>
                {addedCart ? (
                  <>
                    <CheckCircle size={16} /> Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingCart size={16} /> Add to Cart
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                onClick={() => setSaved((s) => !s)}
                className={`h-12 w-12 shrink-0 border-stone-200 ${saved ? "bg-rose-50 border-rose-200" : ""}`}>
                <Heart
                  size={18}
                  className={
                    saved ? "fill-rose-500 text-rose-500" : "text-stone-500"
                  }
                />
              </Button>
            </div>

            {/* Guarantees */}
            <div className="bg-stone-50 rounded-xl p-4 space-y-2.5">
              {[
                {
                  Icon: Truck,
                  text: "Free delivery within Addis Ababa over 1,000 ETB",
                },
                {
                  Icon: RotateCcw,
                  text: "7-day return policy for undamaged items",
                },
                {
                  Icon: Shield,
                  text: "Buyer protection on all marketplace orders",
                },
              ].map(({ Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2.5 text-sm text-stone-600">
                  <Icon size={14} className="text-[#5f230c] shrink-0" />
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Seller card ── */}
        <Card className="bg-white border-0 ring-1 ring-stone-200 shadow-sm mb-8">
          <CardContent className="p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Avatar
              className={`h-16 w-16 bg-gradient-to-br ${seller.bg} shrink-0`}>
              <AvatarFallback className="font-bold text-lg bg-transparent text-stone-700">
                {seller.avatar}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <p className="font-bold text-stone-900">{seller.name}</p>
                {seller.verified && (
                  <span className="flex items-center gap-1 text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-medium">
                    <CheckCircle size={10} /> Verified
                  </span>
                )}
              </div>
              <p className="text-sm text-stone-500">{seller.shop}</p>
              <div className="flex items-center gap-4 mt-2 text-sm text-stone-500">
                <span className="flex items-center gap-1">
                  <Star size={12} className="fill-amber-400 text-amber-400" />{" "}
                  {seller.rating}/5
                </span>
                <span>{seller.totalSales.toLocaleString()} sales</span>
                <span className="flex items-center gap-1">
                  <MapPin size={12} /> {seller.location}
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                asChild
                size="sm"
                variant="outline"
                className="border-stone-300 gap-1.5 text-xs h-8">
                <Link href={`/sellers/${seller.id}`}>
                  <Package size={12} /> View Shop
                </Link>
              </Button>
              <Button
                size="sm"
                className="bg-[#5f230c] text-white gap-1.5 text-xs h-8 hover:bg-[#7a2e0f]">
                <MessageCircle size={12} /> Message
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* ── Description ── */}
        <div className="bg-white rounded-xl ring-1 ring-stone-200 shadow-sm p-6 mb-8">
          <h2 className="font-bold text-stone-900 text-lg mb-4">
            About This Product
          </h2>
          <div className="prose prose-sm text-stone-600 max-w-none space-y-3">
            <p>
              This {product.name.toLowerCase()} is a masterfully handcrafted
              piece from {product.seller}'s studio in {seller.location}. Each
              item is made using traditional Ethiopian techniques passed down
              through generations, using only the finest locally sourced
              materials.
            </p>
            <p>
              No two pieces are exactly alike — the slight variations in pattern
              and color are what make each item truly one-of-a-kind. This
              product reflects the rich cultural heritage of Ethiopian
              artisanship and the talent of the women who dedicate their lives
              to preserving these traditions.
            </p>
            <ul className="list-disc list-inside space-y-1 text-stone-500">
              <li>Authentic handmade by skilled Ethiopian artisan</li>
              <li>100% locally sourced materials</li>
              <li>Each piece individually inspected for quality</li>
              <li>Supports women-owned businesses and fair trade practices</li>
              <li>Includes artisan certificate of authenticity</li>
            </ul>
          </div>
        </div>

        {/* ── Reviews ── */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-stone-900 text-lg">
              Customer Reviews
            </h2>
            <div className="flex items-center gap-2">
              <StarRow rating={product.rating} size={16} />
              <span className="text-sm text-stone-500">
                {product.reviews} reviews
              </span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {REVIEWS.map((r) => (
              <Card
                key={r.id}
                className="bg-white border-0 ring-1 ring-stone-200 shadow-sm">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <Avatar className="h-9 w-9 bg-amber-100">
                      <AvatarFallback className="text-xs font-bold text-stone-700 bg-transparent">
                        {r.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-semibold text-stone-800">
                        {r.author}
                      </p>
                      <p className="text-xs text-stone-400">{r.date}</p>
                    </div>
                    <div className="ml-auto">
                      <StarRow rating={r.rating} size={12} />
                    </div>
                  </div>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {r.text}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* ── Related products ── */}
        {related.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-stone-900 text-lg">
                More in {product.cat}
              </h2>
              <Link
                href={`/marketplace?cat=${encodeURIComponent(product.cat)}`}
                className="text-sm text-[#5f230c] hover:underline font-medium">
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {related.map((p) => (
                <Link key={p.id} href={`/marketplace/${p.id}`}>
                  <Card className="bg-white border-0 ring-1 ring-stone-200 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 overflow-hidden">
                    <div
                      className={`h-36 bg-gradient-to-br ${p.bg} flex items-center justify-center`}>
                      <Package size={28} className="text-stone-300" />
                    </div>
                    <CardContent className="p-3">
                      <p className="text-xs font-semibold text-stone-800 leading-tight line-clamp-2">
                        {p.name}
                      </p>
                      <p className="text-sm font-bold text-[#5f230c] mt-1">
                        {p.price.toLocaleString()} ETB
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
