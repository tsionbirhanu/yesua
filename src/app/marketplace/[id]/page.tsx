"use client";

import { useState, useEffect } from "react";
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
  Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import Footer from "@/components/Footer";
import type { HomeProduct } from "@/types";

const FALLBACK_IMG = "https://placehold.co/400x400/f5f0eb/94a3b8?text=No+Image";

function safeImg(src: string | undefined | null): string {
  if (!src) return FALLBACK_IMG;
  try {
    new URL(src);
    return src;
  } catch {
    return FALLBACK_IMG;
  }
}

const REVIEWS = [
  {
    id: 1,
    author: "Sara Bekele",
    avatar: "SB",
    rating: 5,
    date: "Nov 12, 2024",
    text: "Absolutely stunning quality. Even better than the photos. The craftsmanship is incredible — I can feel the love and skill put into every detail.",
  },
  {
    id: 2,
    author: "Kidist Alemu",
    avatar: "KA",
    rating: 5,
    date: "Nov 5, 2024",
    text: "Received as a gift and she was absolutely thrilled. Fast delivery and everything arrived in perfect condition.",
  },
  {
    id: 3,
    author: "Yonas Tesfaye",
    avatar: "YT",
    rating: 4,
    date: "Oct 28, 2024",
    text: "Great quality product. The colors are vivid and true to the listing. Took about 5 days to arrive which is reasonable.",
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
            i <= Math.round(rating)
              ? "fill-amber-400 text-amber-400"
              : "text-stone-200"
          }
        />
      ))}
      {count !== undefined && (
        <span className="text-sm text-stone-500 ml-1">({count} reviews)</span>
      )}
    </div>
  );
}

function ProductSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 animate-pulse">
      <div className="space-y-3">
        <div className="w-full aspect-square rounded-2xl bg-gray-200" />
        <div className="flex gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="w-16 h-16 rounded-xl bg-gray-200" />
          ))}
        </div>
      </div>
      <div className="space-y-4">
        <div className="h-4 w-20 bg-gray-200 rounded-full" />
        <div className="h-8 bg-gray-200 rounded w-3/4" />
        <div className="h-4 w-40 bg-gray-200 rounded" />
        <div className="h-4 w-32 bg-gray-200 rounded" />
        <div className="h-10 w-32 bg-gray-200 rounded" />
        <div className="h-12 bg-gray-200 rounded-xl" />
      </div>
    </div>
  );
}

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<HomeProduct | null>(null);
  const [related, setRelated] = useState<HomeProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [saved, setSaved] = useState(false);
  const [activeImg, setActiveImg] = useState(0);
  const [addedCart, setAddedCart] = useState(false);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/products/${id}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.success && d.data) {
          setProduct(d.data);
          // fetch related by category
          return fetch(
            `/api/products?category=${encodeURIComponent(d.data.category)}&limit=5`,
          );
        } else {
          setError("Product not found");
        }
      })
      .then((r) => r && r.json())
      .then((d) => {
        if (d?.success)
          setRelated(
            (d.data as HomeProduct[]).filter((p) => p.id !== id).slice(0, 4),
          );
      })
      .catch(() => setError("Failed to load product"))
      .finally(() => setLoading(false));
  }, [id]);

  function handleAddCart() {
    setAddedCart(true);
    setTimeout(() => setAddedCart(false), 2000);
  }

  return (
    <div className="min-h-screen bg-[#faf7f4]">
      {/* ── Top Nav ── */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-stone-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 bg-[#5f230c] rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">Y</span>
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
            <Link href="/signup">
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
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-stone-400 mb-6">
          <Link href="/" className="hover:text-[#5f230c]">
            Home
          </Link>
          <ChevronRight size={12} />
          <Link href="/marketplace" className="hover:text-[#5f230c]">
            Marketplace
          </Link>
          {product && (
            <>
              <ChevronRight size={12} />
              <span className="text-[#5f230c] font-medium">
                {product.category}
              </span>
            </>
          )}
        </nav>

        <Link
          href="/marketplace"
          className="inline-flex items-center gap-1.5 text-sm text-stone-500 hover:text-[#5f230c] mb-6 transition-colors">
          <ArrowLeft size={14} /> Back to marketplace
        </Link>

        {loading && <ProductSkeleton />}

        {error && !loading && (
          <div className="text-center py-24">
            <Package size={56} className="mx-auto mb-4 text-gray-300" />
            <h2 className="text-xl font-bold text-gray-700 mb-2">
              Product not found
            </h2>
            <p className="text-gray-500 mb-6">{error}</p>
            <Link
              href="/marketplace"
              className="inline-flex items-center gap-2 bg-[#5f230c] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#7a2e0f] transition-colors">
              Browse Marketplace
            </Link>
          </div>
        )}

        {product && !loading && (
          <>
            {/* ── Main product section ── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
              {/* Left — Image gallery */}
              <div className="space-y-3">
                <div className="w-full aspect-square rounded-2xl overflow-hidden bg-gray-100 shadow-md">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={safeImg(product.images?.[activeImg])}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {product.images && product.images.length > 1 && (
                  <div className="flex gap-2">
                    {product.images.slice(0, 4).map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImg(i)}
                        className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-colors shrink-0 ${activeImg === i ? "border-[#5f230c]" : "border-transparent"}`}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={safeImg(img)}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right — Product info */}
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-1 rounded w-fit mb-3">
                  {product.category}
                </span>
                <div className="flex items-start gap-2 mb-2">
                  <h1 className="text-2xl md:text-3xl font-bold text-stone-900 leading-tight">
                    {product.name}
                  </h1>
                  {product.is_featured && (
                    <Badge className="bg-amber-400 text-[#5f230c] font-bold border-0 shrink-0 mt-1">
                      Featured
                    </Badge>
                  )}
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm text-stone-500">Sold by</span>
                  <span className="text-sm text-[#5f230c] font-medium">
                    Verified Artisan
                  </span>
                  <CheckCircle size={13} className="text-emerald-500" />
                </div>

                <div className="flex items-center gap-3 mb-1">
                  <StarRow
                    rating={product.average_rating}
                    count={product.review_count}
                    size={16}
                  />
                  <span className="flex items-center gap-1 text-xs text-stone-400">
                    <Eye size={12} /> {product.views_count ?? 0} views
                  </span>
                </div>

                <Separator className="my-4" />

                <div className="mb-5">
                  <span className="text-4xl font-bold text-[#5f230c]">
                    {product.price.toLocaleString()}
                  </span>
                  <span className="text-lg text-stone-500 ml-1">ETB</span>
                  {product.quantity > 0 ? (
                    <p className="text-sm text-emerald-600 font-medium mt-1 flex items-center gap-1">
                      <CheckCircle size={13} /> In stock — {product.quantity}{" "}
                      available
                    </p>
                  ) : (
                    <p className="text-sm text-red-500 font-medium mt-1">
                      Out of stock
                    </p>
                  )}
                </div>

                {product.quantity > 0 && (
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
                        onClick={() =>
                          setQty((q) => Math.min(product.quantity, q + 1))
                        }
                        className="px-3 py-1.5 hover:bg-stone-100 transition-colors">
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex gap-3 mb-6">
                  <Button
                    onClick={handleAddCart}
                    disabled={product.quantity === 0}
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

            {/* ── Seller card placeholder ── */}
            <Card className="bg-white border-0 ring-1 ring-stone-200 shadow-sm mb-8">
              <CardContent className="p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Avatar className="h-16 w-16 bg-amber-100 shrink-0">
                  <AvatarFallback className="font-bold text-lg bg-transparent text-stone-700">
                    VA
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-bold text-stone-900">Verified Artisan</p>
                    <span className="flex items-center gap-1 text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-medium">
                      <CheckCircle size={10} /> Verified
                    </span>
                  </div>
                  <p className="text-sm text-stone-500">
                    Skilled Ethiopian craftsperson
                  </p>
                  <div className="flex items-center gap-3 mt-2 text-sm text-stone-500">
                    <span className="flex items-center gap-1">
                      <MapPin size={12} /> Ethiopia
                    </span>
                  </div>
                </div>
                <Button
                  size="sm"
                  className="bg-[#5f230c] text-white gap-1.5 text-xs h-8 hover:bg-[#7a2e0f]">
                  <MessageCircle size={12} /> Message
                </Button>
              </CardContent>
            </Card>

            {/* ── Description ── */}
            <div className="bg-white rounded-xl ring-1 ring-stone-200 shadow-sm p-6 mb-8">
              <h2 className="font-bold text-stone-900 text-lg mb-4">
                About This Product
              </h2>
              <p className="text-stone-600 text-sm leading-relaxed">
                {product.description ||
                  `This ${product.name.toLowerCase()} is a beautifully handcrafted piece from a verified Ethiopian artisan. Made using traditional techniques with locally sourced materials.`}
              </p>
            </div>

            {/* ── Reviews ── */}
            <div className="mb-12">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-bold text-stone-900 text-lg">
                  Customer Reviews
                </h2>
                <StarRow
                  rating={product.average_rating}
                  count={product.review_count}
                  size={16}
                />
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
                    More in {product.category}
                  </h2>
                  <Link
                    href={`/marketplace?category=${encodeURIComponent(product.category)}`}
                    className="text-sm text-[#5f230c] hover:underline font-medium">
                    View all →
                  </Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {related.map((p) => (
                    <Link key={p.id} href={`/marketplace/${p.id}`}>
                      <Card className="bg-white border-0 ring-1 ring-stone-200 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 overflow-hidden">
                        <div className="h-36 bg-gray-50 overflow-hidden">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={safeImg(p.images?.[0])}
                            alt={p.name}
                            className="w-full h-full object-cover"
                          />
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
          </>
        )}
      </div>

      <Footer />
    </div>
  );
}
