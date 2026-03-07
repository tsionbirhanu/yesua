"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ShoppingBag, Heart, Search, Bell, Menu, X, Star, Package,
  Home, Compass, Settings, LogOut, ChevronRight, MapPin,
  CheckCircle, Clock, AlertCircle, Truck, BarChart2,
  MessageSquare, User, ArrowUpRight, Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const NAV_ITEMS = [
  { icon: Home,        label: "Home",       active: true },
  { icon: Compass,     label: "Browse" },
  { icon: ShoppingBag, label: "My Orders" },
  { icon: Heart,       label: "Saved Items" },
  { icon: MessageSquare, label: "Messages" },
  { icon: User,        label: "Profile" },
  { icon: Settings,    label: "Settings" },
];

const ORDERS = [
  { id: "ORD-2001", seller: "Fatima Handcraft Studio", product: "Ethiopia Handwoven Gabi", amount: 850, qty: 1, status: "delivered", date: "Feb 28, 2026", thumbnail: "from-amber-100 to-amber-200" },
  { id: "ORD-2005", seller: "Fatima Handcraft Studio", product: "Coptic Cross Necklace", amount: 1500, qty: 1, status: "shipped", date: "Mar 4, 2026", thumbnail: "from-stone-100 to-stone-200" },
  { id: "ORD-2004", seller: "Hana Home & Spice", product: "Organic Berbere (×3)", amount: 540, qty: 3, status: "pending", date: "Mar 6, 2026", thumbnail: "from-red-100 to-orange-100" },
];

const SAVED = [
  { name: "Ethiopian Handwoven Gabi", seller: "Fatima Ali", price: 850, rating: 5, reviews: 18, bg: "from-amber-100 to-amber-200", category: "Textiles" },
  { name: "Silver Coptic Cross Necklace", seller: "Fatima Ali", price: 1500, rating: 5, reviews: 31, bg: "from-stone-100 to-stone-200", category: "Jewelry" },
  { name: "St. George Painting", seller: "Mekdes Worku", price: 2500, rating: 5, reviews: 12, bg: "from-rose-100 to-pink-100", category: "Art" },
  { name: "Wild Ethiopian Honey (1 kg)", seller: "Hana Solomon", price: 650, rating: 5, reviews: 24, bg: "from-yellow-100 to-amber-100", category: "Food" },
];

const RECOMMENDED = [
  { name: "Traditional Jebena (Coffee Pot)", seller: "Tigist Haile", price: 380, rating: 5, reviews: 42, bg: "from-stone-200 to-amber-100" },
  { name: "Large Mesob Dining Basket", seller: "Tigist Haile", price: 650, rating: 4, reviews: 28, bg: "from-lime-100 to-emerald-100" },
  { name: "Yirgacheffe Coffee (500 g)", seller: "Hana Solomon", price: 480, rating: 5, reviews: 54, bg: "from-amber-100 to-brown-100" },
  { name: "Habesha Kemis", seller: "Fatima Ali", price: 1200, rating: 5, reviews: 24, bg: "from-orange-100 to-rose-100" },
];

const STATUS_CONFIG = {
  delivered: { label: "Delivered", color: "bg-emerald-100 text-emerald-700", icon: CheckCircle, trackColor: "bg-emerald-500" },
  shipped:   { label: "Shipped",   color: "bg-blue-100 text-blue-700",       icon: Truck,        trackColor: "bg-blue-500" },
  confirmed: { label: "Confirmed", color: "bg-amber-100 text-amber-700",     icon: CheckCircle, trackColor: "bg-amber-500" },
  pending:   { label: "Pending",   color: "bg-stone-100 text-stone-600",     icon: Clock,        trackColor: "bg-stone-400" },
  cancelled: { label: "Cancelled", color: "bg-red-100 text-red-600",         icon: AlertCircle, trackColor: "bg-red-400" },
} as const;

function StarRating({ rating, size = 13 }: { rating: number; size?: number }) {
  return (
    <span className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={size} className={i <= rating ? "fill-amber-400 text-amber-400" : "text-stone-200"} />
      ))}
    </span>
  );
}

function StatusBadge({ status }: { status: keyof typeof STATUS_CONFIG }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-0.5 rounded-full ${cfg.color}`}>
      {cfg.label}
    </span>
  );
}

export default function BuyerDashboardPage() {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("Home");
  const [profile, setProfile] = useState<{ full_name?: string; email?: string } | null>(null);
  const [latestProducts, setLatestProducts] = useState<
    Array<{
      id: string;
      name: string;
      category: string;
      price: number;
      images: string[];
      description: string | null;
    }>
  >([]);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      router.push("/login");
      return;
    }

    fetch("/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => {
        if (d?.data) setProfile(d.data);
      })
      .catch(() => {});

    fetch("/api/products?page=1&limit=8")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d?.data)) {
          setLatestProducts(d.data);
        }
      })
      .catch(() => {});
  }, [router]);

  const buyerName = profile?.full_name ?? "Buyer";
  const buyerEmail = profile?.email ?? "";
  const buyerInitials = buyerName
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) || "BU";

  return (
    <div className="flex h-screen bg-[#faf7f4] overflow-hidden">

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-20 bg-black/40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* ── Sidebar ── */}
      <aside className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-[#5f230c] text-white flex flex-col
        transform transition-transform duration-200
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:relative lg:translate-x-0 lg:flex
      `}>
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <span className="text-xl font-bold tracking-wide">YESUA</span>
          <button className="lg:hidden" onClick={() => setSidebarOpen(false)}><X size={20} /></button>
        </div>

        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
          <Avatar className="h-10 w-10 ring-2 ring-amber-400/60">
            <AvatarFallback className="bg-amber-400 text-[#5f230c] font-bold text-sm">{buyerInitials}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate">{buyerName}</p>
            <p className="text-xs text-amber-300">Buyer</p>
            <p className="text-[10px] text-white/70 truncate">{buyerEmail}</p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV_ITEMS.map(({ icon: Icon, label }) => (
            <button key={label} onClick={() => setActiveNav(label)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                ${activeNav === label ? "bg-white/15 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"}`}>
              <Icon size={18} />{label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/70 hover:text-white hover:bg-white/10 transition-colors">
            <LogOut size={18} />Sign Out
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* Top bar */}
        <header className="flex items-center gap-4 px-6 py-4 bg-white border-b border-stone-200 shrink-0">
          <button className="lg:hidden" onClick={() => setSidebarOpen(true)}>
            <Menu size={22} className="text-stone-600" />
          </button>
          <div className="relative flex-1 max-w-md hidden sm:block">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <Input placeholder="Search products, sellers…" className="pl-9 h-9 bg-stone-50 border-stone-200 text-sm" />
          </div>
          <div className="ml-auto flex items-center gap-3">
            <Button size="sm" className="bg-[#5f230c] text-white hover:bg-[#7a2e0f] gap-1.5 text-xs hidden sm:flex">
              <Compass size={13} /> Browse Market
            </Button>
            <button className="relative p-2 rounded-full hover:bg-stone-100">
              <Bell size={20} className="text-stone-600" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-amber-400 rounded-full" />
            </button>
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-amber-400 text-[#5f230c] font-bold text-xs">{buyerInitials}</AvatarFallback>
            </Avatar>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">

          {/* ── Welcome banner ── */}
          <div className="bg-gradient-to-r from-[#5f230c] via-[#7a2e0f] to-amber-800 px-6 py-8">
            <div className="max-w-5xl mx-auto flex items-center gap-4">
              <Avatar className="h-16 w-16 ring-4 ring-amber-400/80 shrink-0">
                <AvatarFallback className="bg-amber-400 text-[#5f230c] text-xl font-bold">{buyerInitials}</AvatarFallback>
              </Avatar>
              <div className="text-white">
                <p className="text-amber-200 text-sm mb-0.5">Welcome back,</p>
                <h1 className="text-2xl font-bold">{buyerName}</h1>
                <p className="text-white/70 text-sm flex items-center gap-1 mt-1">
                  <MapPin size={13} /> {buyerEmail || "Buyer account"}
                </p>
              </div>
              <div className="ml-auto hidden sm:block">
                <Button className="bg-amber-400 text-[#5f230c] hover:bg-amber-500 font-semibold gap-2">
                  <Compass size={15} /> Discover New Items
                </Button>
              </div>
            </div>
          </div>

          {/* ── Stats ── */}
          <div className="max-w-5xl mx-auto px-6 -mt-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: "Total Orders", value: "12", icon: ShoppingBag, color: "text-[#5f230c]", bg: "bg-amber-50", change: "+2 this month" },
                { label: "Delivered", value: "9", icon: CheckCircle, color: "text-emerald-600", bg: "bg-emerald-50", change: "75% success rate" },
                { label: "Saved Items", value: "4", icon: Heart, color: "text-rose-500", bg: "bg-rose-50", change: "View wishlist" },
                { label: "Total Spent", value: "8,450 ETB", icon: BarChart2, color: "text-blue-600", bg: "bg-blue-50", change: "This year" },
              ].map(s => (
                <Card key={s.label} className="bg-white shadow-sm border-0 ring-1 ring-stone-200">
                  <CardContent className="flex items-center gap-3 py-4">
                    <div className={`${s.bg} p-2.5 rounded-lg`}>
                      <s.icon size={20} className={s.color} />
                    </div>
                    <div>
                      <p className="text-xl font-bold text-stone-800">{s.value}</p>
                      <p className="text-xs text-stone-500">{s.label}</p>
                      <p className="text-[10px] text-stone-400">{s.change}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="max-w-5xl mx-auto px-6 py-6 space-y-8">

            {/* ── Latest Posted Products (real fetched data) ── */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-stone-800">Latest Posted Products</h2>
              </div>
              {latestProducts.length ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {latestProducts.map((item) => (
                    <Card key={item.id} className="bg-white border-0 ring-1 ring-stone-200 shadow-sm overflow-hidden">
                      <div className="h-36 bg-stone-100 flex items-center justify-center overflow-hidden">
                        {item.images?.[0] ? (
                          <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                        ) : (
                          <Package size={30} className="text-stone-300" />
                        )}
                      </div>
                      <CardContent className="py-3">
                        <p className="text-sm font-semibold text-stone-800 line-clamp-2">{item.name}</p>
                        <p className="text-xs text-stone-400">{item.category}</p>
                        <p className="text-sm font-bold text-[#5f230c] mt-1">{Number(item.price).toLocaleString()} ETB</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-stone-500">No posted products yet.</p>
              )}
            </section>

            {/* ── Recent Orders ── */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-stone-800">Recent Orders</h2>
                <button className="text-xs text-[#5f230c] font-medium flex items-center gap-0.5 hover:underline">
                  View all <ChevronRight size={13} />
                </button>
              </div>
              <div className="space-y-3">
                {ORDERS.map(o => {
                  const cfg = STATUS_CONFIG[o.status as keyof typeof STATUS_CONFIG];
                  const Icon = cfg.icon;
                  return (
                    <Card key={o.id} className="bg-white border-0 ring-1 ring-stone-200 shadow-sm hover:shadow-md transition-shadow">
                      <CardContent className="flex items-center gap-4 py-4">
                        {/* Thumbnail */}
                        <div className={`h-14 w-14 rounded-xl bg-gradient-to-br ${o.thumbnail} flex items-center justify-center shrink-0`}>
                          <Package size={22} className="text-stone-400" />
                        </div>
                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-stone-800 text-sm truncate">{o.product}</p>
                          <p className="text-xs text-stone-400 mb-1">{o.seller} · Qty: {o.qty}</p>
                          <StatusBadge status={o.status as keyof typeof STATUS_CONFIG} />
                        </div>
                        {/* Amount + date */}
                        <div className="text-right shrink-0">
                          <p className="font-bold text-stone-800">{o.amount.toLocaleString()} ETB</p>
                          <p className="text-xs text-stone-400 mt-0.5">{o.date}</p>
                          <p className="text-[11px] font-mono text-stone-400">{o.id}</p>
                        </div>
                        <Button size="sm" variant="outline" className="border-stone-200 h-8 text-xs shrink-0 hidden sm:flex">
                          Details
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </section>

            {/* ── Saved Items ── */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-stone-800">Saved Items</h2>
                <button className="text-xs text-[#5f230c] font-medium flex items-center gap-0.5 hover:underline">
                  View all <ChevronRight size={13} />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {SAVED.map((item, i) => (
                  <Card key={i} className="bg-white border-0 ring-1 ring-stone-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden group">
                    <div className={`h-36 bg-gradient-to-br ${item.bg} flex items-center justify-center relative`}>
                      <Package size={32} className="text-stone-300" />
                      <button className="absolute top-2 right-2 h-7 w-7 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Heart size={13} className="fill-rose-500 text-rose-500" />
                      </button>
                      <Badge className="absolute top-2 left-2 bg-white/80 text-stone-600 border-0 text-[10px] font-medium">{item.category}</Badge>
                    </div>
                    <CardContent className="py-3">
                      <p className="text-sm font-semibold text-stone-800 leading-tight mb-0.5 line-clamp-2">{item.name}</p>
                      <p className="text-xs text-stone-400 mb-1.5">{item.seller}</p>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#5f230c] text-sm">{item.price.toLocaleString()} ETB</span>
                        <StarRating rating={item.rating} size={11} />
                      </div>
                      <Button size="sm" className="w-full mt-2.5 h-7 bg-[#5f230c] hover:bg-[#7a2e0f] text-white text-xs gap-1">
                        <ShoppingBag size={11} /> Add to Cart
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* ── Recommended ── */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-stone-800">Recommended For You</h2>
                <button className="text-xs text-[#5f230c] font-medium flex items-center gap-0.5 hover:underline">
                  See more <ArrowUpRight size={13} />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {RECOMMENDED.map((item, i) => (
                  <Card key={i} className="bg-white border-0 ring-1 ring-stone-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden group cursor-pointer">
                    <div className={`h-32 bg-gradient-to-br ${item.bg} flex items-center justify-center relative`}>
                      <Package size={28} className="text-stone-300" />
                      <button className="absolute top-2 right-2 h-6 w-6 bg-white/70 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Heart size={11} className="text-stone-400" />
                      </button>
                    </div>
                    <CardContent className="py-3">
                      <p className="text-xs font-semibold text-stone-800 leading-tight mb-0.5 line-clamp-2">{item.name}</p>
                      <p className="text-[10px] text-stone-400">{item.seller}</p>
                      <div className="flex items-center justify-between mt-1.5">
                        <span className="font-bold text-[#5f230c] text-sm">{item.price.toLocaleString()} ETB</span>
                      </div>
                      <div className="flex items-center gap-1 mt-1">
                        <StarRating rating={item.rating} size={10} />
                        <span className="text-[10px] text-stone-400">({item.reviews})</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

          </div>
          <div className="h-8" />
        </div>
      </div>
    </div>
  );
}

