"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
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
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import Footer from "@/components/Footer";
import type { HomeProduct } from "@/types";
import { resolveProductImage } from "@/lib/utils/images";
import { getClientToken } from "@/lib/utils/client-auth";

const FALLBACK_IMG = "https://placehold.co/400x400/f5f0eb/94a3b8?text=No+Image";

function safeImg(url?: string | null): string {
  const resolved = resolveProductImage(url);
  return resolved || FALLBACK_IMG;
}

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
  const router = useRouter();
  const [product, setProduct] = useState<HomeProduct | null>(null);
  const [related, setRelated] = useState<HomeProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [saved, setSaved] = useState(false);
  const [activeImg, setActiveImg] = useState(0);
  const [reviews, setReviews] = useState<any[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);

  // Order modal state
  const [orderModal, setOrderModal] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [deliveryNotes, setDeliveryNotes] = useState("");
  const [orderPlacing, setOrderPlacing] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<string | null>(null);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [loggedInUser, setLoggedInUser] = useState<{ role: string } | null>(
    null,
  );

  useEffect(() => {
    const u = localStorage.getItem("yesua_user");
    if (u) {
      try {
        setLoggedInUser(JSON.parse(u));
      } catch {}
    }
  }, []);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/products/${id}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.success && d.data) {
          setProduct(d.data);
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

    // Fetch reviews
    setReviewsLoading(true);
    fetch(`/api/reviews?product_id=${id}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.data) setReviews(d.data);
      })
      .catch(console.error)
      .finally(() => setReviewsLoading(false));
  }, [id]);

  function handleOrderNow() {
    if (!loggedInUser) {
      router.push(`/login?next=/marketplace/${id}`);
      return;
    }
    const token = getClientToken();
    if (!token) {
      router.push(`/login?next=/marketplace/${id}`);
      return;
    }
    if (loggedInUser.role !== "buyer") {
      setOrderError(
        "Only buyers can place orders. Please log in with a buyer account.",
      );
      return;
    }
    setOrderError(null);
    setOrderSuccess(null);
    setDeliveryAddress("");
    setDeliveryNotes("");
    setOrderModal(true);
  }

  async function handlePlaceOrder() {
    if (!deliveryAddress.trim()) {
      setOrderError("Delivery address is required.");
      return;
    }
    setOrderPlacing(true);
    setOrderError(null);
    try {
      const token = getClientToken();
      if (!token) {
        setOrderError("Your session expired. Please log in again.");
        router.push(`/login?next=/marketplace/${id}`);
        return;
      }

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          product_id: id,
          quantity: qty,
          delivery_address: deliveryAddress.trim(),
          delivery_notes: deliveryNotes.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setOrderSuccess(data.data?.order?.id ?? "placed");
      } else {
        if (res.status === 401) {
          setOrderError("Your session expired. Please log in again.");
          router.push(`/login?next=/marketplace/${id}`);
        } else {
          setOrderError(
            data.error ??
              data.message ??
              "Failed to place order. Please try again.",
          );
        }
      }
    } catch {
      setOrderError("Network error. Please check your connection.");
    } finally {
      setOrderPlacing(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#faf7f4]">
      {/* ── Top Nav ── */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-stone-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <img
              src="/images/logo.svg"
              alt="YESUA Logo"
              className="h-14 w-auto object-contain"
            />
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
                    onClick={handleOrderNow}
                    disabled={product.quantity === 0}
                    className="flex-1 h-12 text-sm font-semibold gap-2 bg-[#5f230c] hover:bg-[#7a2e0f] text-white">
                    <ShoppingCart size={16} />
                    {product.quantity === 0 ? "Out of Stock" : "Buy Now"}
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
                {orderError && !orderModal && (
                  <p className="text-sm text-red-600 bg-red-50 rounded-xl px-4 py-2 mb-3">
                    {orderError}
                  </p>
                )}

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
                {reviewsLoading && (
                  <p className="text-sm text-stone-400 col-span-2">
                    Loading reviews...
                  </p>
                )}
                {!reviewsLoading && reviews.length === 0 && (
                  <p className="text-sm text-stone-400 col-span-2">
                    No reviews yet. Be the first to review!
                  </p>
                )}
                {reviews.map((r) => (
                  <Card
                    key={r.id}
                    className="bg-white border-0 ring-1 ring-stone-200 shadow-sm">
                    <CardContent className="p-5">
                      <div className="flex items-center gap-3 mb-3">
                        <Avatar className="h-9 w-9 bg-amber-100">
                          <AvatarFallback className="text-xs font-bold text-stone-700 bg-transparent">
                            {(r.buyer?.full_name ?? "U")
                              .charAt(0)
                              .toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-semibold text-stone-800">
                            {r.buyer?.full_name ?? "Buyer"}
                          </p>
                          <p className="text-xs text-stone-400">
                            {new Date(r.created_at).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              },
                            )}
                          </p>
                        </div>
                        <div className="ml-auto">
                          <StarRow rating={r.rating} size={12} />
                        </div>
                      </div>
                      <p className="text-sm text-stone-600 leading-relaxed">
                        {r.review_text}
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

      {/* Floating AI Bar for Sellers */}
      {loggedInUser &&
        (loggedInUser.role === "seller" || loggedInUser.role === "agent") && (
          <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-t border-stone-200 p-4 animate-in slide-in-from-bottom-full duration-500">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              <div className="hidden md:block">
                <p className="text-sm font-bold text-stone-900">
                  Manage your product with AI
                </p>
                <p className="text-xs text-stone-500">
                  Generate social media content in seconds
                </p>
              </div>
              <button
                onClick={() =>
                  window.dispatchEvent(
                    new CustomEvent("open-yesua-ai", {
                      detail: {
                        tab: "captions",
                        payload: {
                          type: "caption_generation",
                          name: product?.name,
                          description: product?.description,
                          category: product?.category,
                        },
                      },
                    }),
                  )
                }
                className="w-full md:w-auto flex items-center justify-center gap-2 bg-[#1a2b4b] text-white px-8 py-3 rounded-xl font-black text-sm hover:bg-blue-900 transition-all shadow-xl shadow-blue-900/20">
                <Sparkles size={16} className="text-blue-400" />
                Generate captions for this product
              </button>
            </div>
          </div>
        )}

      {/* ── Order Modal ── */}
      {orderModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
            {orderSuccess ? (
              /* Success state */
              <div className="p-8 text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} className="text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Order Placed!
                </h3>
                <p className="text-gray-500 text-sm mb-6">
                  Your order has been received. The seller will confirm it
                  shortly.
                </p>
                <div className="flex flex-col gap-3">
                  <Link
                    href="/dashboard/buyer/orders"
                    className="w-full bg-[#5f230c] text-white text-sm font-semibold py-3 rounded-xl text-center hover:bg-[#7a2e0f] transition-colors">
                    View My Orders
                  </Link>
                  <button
                    onClick={() => {
                      setOrderModal(false);
                      setOrderSuccess(null);
                    }}
                    className="w-full text-gray-500 text-sm py-2 hover:text-gray-800 transition-colors">
                    Continue Shopping
                  </button>
                </div>
              </div>
            ) : (
              /* Form state */
              <>
                <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-gray-900">
                    Place Your Order
                  </h3>
                  <button
                    onClick={() => setOrderModal(false)}
                    className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
                    ✕
                  </button>
                </div>
                <div className="p-6 space-y-4">
                  {/* Order summary */}
                  <div className="bg-stone-50 rounded-2xl p-4 flex items-center gap-3">
                    <img
                      src={safeImg(product?.images?.[0])}
                      alt=""
                      className="w-14 h-14 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 text-sm truncate">
                        {product?.name}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {qty} × {product?.price.toLocaleString()} ETB
                      </p>
                    </div>
                    <span className="font-bold text-[#5f230c] text-sm shrink-0">
                      {((product?.price ?? 0) * qty).toLocaleString()} ETB
                    </span>
                  </div>

                  {/* Delivery address */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Delivery Address <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      rows={3}
                      placeholder="e.g. Bole Sub-city, Addis Ababa, near Edna Mall, House 456"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#5f230c] resize-none"
                    />
                  </div>

                  {/* Delivery notes */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Delivery Notes{" "}
                      <span className="text-gray-400">(optional)</span>
                    </label>
                    <input
                      type="text"
                      value={deliveryNotes}
                      onChange={(e) => setDeliveryNotes(e.target.value)}
                      placeholder="e.g. Call before delivery"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#5f230c]"
                    />
                  </div>

                  {orderError && (
                    <p className="text-sm text-red-600 bg-red-50 rounded-xl px-4 py-2">
                      {orderError}
                    </p>
                  )}
                </div>
                <div className="p-6 pt-0 flex gap-3">
                  <button
                    onClick={() => setOrderModal(false)}
                    className="flex-1 border border-gray-200 text-gray-600 text-sm font-semibold py-3 rounded-xl hover:bg-gray-50 transition-colors">
                    Cancel
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={orderPlacing}
                    className="flex-1 bg-[#5f230c] text-white text-sm font-semibold py-3 rounded-xl hover:bg-[#7a2e0f] transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
                    {orderPlacing
                      ? "Placing..."
                      : `Confirm — ${((product?.price ?? 0) * qty).toLocaleString()} ETB`}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
