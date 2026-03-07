"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Star,
  Package,
  ShoppingBag,
  TrendingUp,
  Plus,
  Eye,
  Edit2,
  MapPin,
  Phone,
  MessageSquare,
  Settings,
  LogOut,
  BarChart2,
  ChevronRight,
  Bell,
  Search,
  Menu,
  X,
  CheckCircle,
  Clock,
  AlertCircle,
  Camera,
  Heart,
  Award,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const NAV_ITEMS = [
  { icon: BarChart2, label: "Dashboard", active: true },
  { icon: Package, label: "My Products" },
  { icon: ShoppingBag, label: "Orders" },
  { icon: Star, label: "Reviews" },
  { icon: TrendingUp, label: "Analytics" },
  { icon: MessageSquare, label: "Messages" },
  { icon: Settings, label: "Settings" },
];

const PRODUCTS = [
  {
    id: 1,
    name: "Ethiopian Handwoven Gabi",
    category: "Textiles",
    price: 850,
    stock: 12,
    views: 243,
    sales: 18,
    status: "active",
    featured: true,
    bg: "from-amber-100 to-amber-200",
  },
  {
    id: 2,
    name: "Traditional Habesha Kemis",
    category: "Textiles",
    price: 1200,
    stock: 7,
    views: 389,
    sales: 24,
    status: "active",
    featured: true,
    bg: "from-orange-100 to-rose-100",
  },
  {
    id: 3,
    name: "Silver Coptic Cross Necklace",
    category: "Jewelry",
    price: 1500,
    stock: 6,
    views: 521,
    sales: 31,
    status: "active",
    featured: true,
    bg: "from-stone-100 to-stone-200",
  },
  {
    id: 4,
    name: "Amber Bead Drop Earrings",
    category: "Jewelry",
    price: 320,
    stock: 15,
    views: 204,
    sales: 12,
    status: "active",
    featured: false,
    bg: "from-yellow-100 to-amber-100",
  },
  {
    id: 5,
    name: "Netela Shawl — White & Gold",
    category: "Textiles",
    price: 450,
    stock: 18,
    views: 178,
    sales: 9,
    status: "active",
    featured: false,
    bg: "from-neutral-100 to-amber-50",
  },
  {
    id: 6,
    name: "Handwoven Cotton Scarf",
    category: "Textiles",
    price: 350,
    stock: 0,
    views: 112,
    sales: 7,
    status: "out_of_stock",
    featured: false,
    bg: "from-teal-100 to-emerald-100",
  },
];

const ORDERS = [
  {
    id: "ORD-2001",
    buyer: "Amira Tadesse",
    product: "Handwoven Gabi",
    amount: 850,
    status: "delivered",
    date: "Feb 28, 2026",
  },
  {
    id: "ORD-2005",
    buyer: "Kofi Mensah",
    product: "Coptic Cross Necklace",
    amount: 1500,
    status: "shipped",
    date: "Mar 4, 2026",
  },
  {
    id: "ORD-2006",
    buyer: "Liya Bekele",
    product: "Habesha Kemis",
    amount: 1200,
    status: "confirmed",
    date: "Mar 5, 2026",
  },
  {
    id: "ORD-2007",
    buyer: "Sara Ahmed",
    product: "Silver Bracelet",
    amount: 720,
    status: "pending",
    date: "Mar 6, 2026",
  },
];

const REVIEWS = [
  {
    buyer: "Amira Tadesse",
    rating: 5,
    text: "Absolutely beautiful quality! The weave is tight and the cotton is very soft. I get compliments every time.",
    date: "Mar 1, 2026",
    product: "Handwoven Gabi",
    avatar: "AT",
  },
  {
    buyer: "Kofi Mensah",
    rating: 5,
    text: "Stunning craftsmanship. Wore it to a wedding and many people asked where I got it. Worth every birr.",
    date: "Feb 22, 2026",
    product: "Coptic Cross Necklace",
    avatar: "KM",
  },
  {
    buyer: "Liya Bekele",
    rating: 4,
    text: "Beautiful scarf, great colors. Delivery was quick and packaging was very careful.",
    date: "Feb 15, 2026",
    product: "Cotton Scarf",
    avatar: "LB",
  },
];

const STATUS_CONFIG = {
  delivered: {
    label: "Delivered",
    color: "bg-emerald-100 text-emerald-700",
    icon: CheckCircle,
  },
  shipped: {
    label: "Shipped",
    color: "bg-blue-100 text-blue-700",
    icon: Clock,
  },
  confirmed: {
    label: "Confirmed",
    color: "bg-amber-100 text-amber-700",
    icon: CheckCircle,
  },
  pending: {
    label: "Pending",
    color: "bg-stone-100 text-stone-600",
    icon: Clock,
  },
  active: {
    label: "Active",
    color: "bg-emerald-100 text-emerald-700",
    icon: CheckCircle,
  },
  out_of_stock: {
    label: "Out of Stock",
    color: "bg-red-100 text-red-600",
    icon: AlertCircle,
  },
} as const;

function StarRating({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <span className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={
            i <= rating ? "fill-amber-400 text-amber-400" : "text-stone-300"
          }
        />
      ))}
    </span>
  );
}

function StatusBadge({ status }: { status: keyof typeof STATUS_CONFIG }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${cfg.color}`}>
      {cfg.label}
    </span>
  );
}

type UserProfile = {
  id: string;
  full_name: string;
  email: string;
  role: string;
  profile: {
    shop_name?: string;
    bio?: string;
    location?: string;
    profile_picture?: string;
    is_verified?: boolean;
  } | null;
};

function getInitials(name: string) {
  return name.trim().split(/\s+/).map((w) => w[0]).join("").toUpperCase().slice(0, 2) || "?";
}

export default function SellerDashboardPage() {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) { router.push("/login"); return; }
    fetch("/api/auth/me", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((d) => { if (d.data) setProfile(d.data); })
      .catch(() => {});
  }, [router]);

  function handleLogout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");
    router.push("/login");
  }

  const name = profile?.full_name ?? "Seller";
  const initials = getInitials(name);
  const shopName = profile?.profile?.shop_name ?? "My Shop";
  const location = profile?.profile?.location ?? "";
  const bio = profile?.profile?.bio ?? "";
  const isVerified = profile?.profile?.is_verified ?? false;
  const avatar = profile?.profile?.profile_picture ?? "";

  return (
    <div className="flex h-screen bg-[#faf7f4] overflow-hidden">
      {/* ── Mobile overlay ── */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Sidebar ── */}
      <aside
        className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-[#5f230c] text-white flex flex-col
        transform transition-transform duration-200
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:relative lg:translate-x-0 lg:flex
      `}>
        {/* Logo */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <span className="text-xl font-bold tracking-wide">YESUA</span>
          <button className="lg:hidden" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        {/* Seller mini-profile */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
          <Avatar className="h-10 w-10 ring-2 ring-amber-400/60">
            <AvatarImage src={avatar} />
            <AvatarFallback className="bg-amber-400 text-[#5f230c] font-bold text-sm">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate">{name}</p>
            <p className="text-xs text-amber-300 truncate">
              {shopName}
            </p>
            <p className="text-[10px] text-white/70 truncate">{profile?.email ?? ""}</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV_ITEMS.map(({ icon: Icon, label }) => (
            <button
              key={label}
              onClick={() => setActiveNav(label)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                ${
                  activeNav === label
                    ? "bg-white/15 text-white"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}>
              <Icon size={18} />
              {label}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-white/10">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/70 hover:text-white hover:bg-white/10 transition-colors">
            <LogOut size={18} />
            Sign Out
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
          <div className="relative flex-1 max-w-xs hidden sm:block">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
            />
            <Input
              placeholder="Search products…"
              className="pl-9 h-9 bg-stone-50 border-stone-200 text-sm"
            />
          </div>
          <div className="ml-auto flex items-center gap-3">
            <button className="relative p-2 rounded-full hover:bg-stone-100">
              <Bell size={20} className="text-stone-600" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-amber-400 rounded-full" />
            </button>
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-amber-400 text-[#5f230c] font-bold text-xs">
                {initials}
              </AvatarFallback>
            </Avatar>
          </div>
        </header>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto">
          {/* ── Profile hero banner ── */}
          <div className="bg-gradient-to-r from-[#5f230c] via-[#7a2e0f] to-[#9a3912] px-6 py-8">
            <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-6">
              {/* Avatar with camera button */}
              <div className="relative shrink-0">
                <Avatar className="h-24 w-24 ring-4 ring-amber-400/80">
                  <AvatarImage src={avatar} />
                  <AvatarFallback className="bg-amber-400 text-[#5f230c] text-2xl font-bold">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <button className="absolute bottom-0 right-0 h-7 w-7 bg-amber-400 rounded-full flex items-center justify-center shadow-md">
                  <Camera size={13} className="text-[#5f230c]" />
                </button>
              </div>

              {/* Info */}
              <div className="flex-1 text-white min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h1 className="text-2xl font-bold">{name}</h1>
                  {isVerified ? (
                    <Badge className="bg-amber-400/20 text-amber-200 border border-amber-400/30 text-xs">
                      <Award size={11} className="mr-1" /> Verified Seller
                    </Badge>
                  ) : null}
                </div>
                <p className="text-amber-200 text-sm flex items-center gap-1 mb-2">
                  <MapPin size={13} /> {location || "Location not set"}
                </p>
                <p className="text-white/80 text-sm leading-relaxed max-w-xl">
                  {bio || "Complete your seller bio in profile settings."}
                </p>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2 shrink-0">
                <Button
                  size="sm"
                  className="bg-amber-400 hover:bg-amber-500 text-[#5f230c] font-semibold gap-2">
                  <Edit2 size={14} /> Edit Profile
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 gap-2">
                  <Eye size={14} /> Public View
                </Button>
              </div>
            </div>
          </div>

          {/* ── Stats row ── */}
          <div className="max-w-5xl mx-auto px-6 -mt-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                {
                  label: "Total Sales",
                  value: "1,240",
                  icon: ShoppingBag,
                  color: "text-[#5f230c]",
                  bg: "bg-amber-50",
                },
                {
                  label: "Avg. Rating",
                  value: "4.9",
                  icon: Star,
                  color: "text-amber-500",
                  bg: "bg-amber-50",
                  sub: "from 94 reviews",
                },
                {
                  label: "Products",
                  value: "24",
                  icon: Package,
                  color: "text-blue-600",
                  bg: "bg-blue-50",
                },
                {
                  label: "Experience",
                  value: "12 Yrs",
                  icon: Award,
                  color: "text-emerald-600",
                  bg: "bg-emerald-50",
                },
              ].map((s) => (
                <Card
                  key={s.label}
                  className="bg-white shadow-sm border-0 ring-1 ring-stone-200">
                  <CardContent className="flex items-center gap-3 py-4">
                    <div className={`${s.bg} p-2.5 rounded-lg`}>
                      <s.icon size={20} className={s.color} />
                    </div>
                    <div>
                      <p className="text-xl font-bold text-stone-800">
                        {s.value}
                      </p>
                      <p className="text-xs text-stone-500">{s.label}</p>
                      {s.sub && (
                        <p className="text-[10px] text-stone-400">{s.sub}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="max-w-5xl mx-auto px-6 py-6 space-y-8">
            {/* ── My Works / Products ── */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-stone-800">My Works</h2>
                <Button
                  size="sm"
                  className="bg-[#5f230c] text-white hover:bg-[#7a2e0f] gap-1.5 text-xs">
                  <Plus size={13} /> Add Product
                </Button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {PRODUCTS.map((p) => (
                  <Card
                    key={p.id}
                    className="bg-white border-0 ring-1 ring-stone-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                    {/* Product image placeholder */}
                    <div
                      className={`h-40 bg-gradient-to-br ${p.bg} flex items-center justify-center relative`}>
                      <Package size={40} className="text-stone-300" />
                      {p.featured && (
                        <Badge className="absolute top-2 left-2 bg-amber-400 text-[#5f230c] text-[10px] font-bold px-2">
                          Featured
                        </Badge>
                      )}
                      <StatusBadge
                        status={p.status as keyof typeof STATUS_CONFIG}
                      />
                    </div>
                    <CardContent className="py-3">
                      <p className="font-semibold text-stone-800 text-sm leading-tight mb-1">
                        {p.name}
                      </p>
                      <p className="text-xs text-stone-400 mb-2">
                        {p.category}
                      </p>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-base font-bold text-[#5f230c]">
                          {p.price.toLocaleString()} ETB
                        </span>
                        <span className="text-xs text-stone-400">
                          {p.stock > 0 ? `${p.stock} in stock` : "No stock"}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-stone-400 mb-3">
                        <span className="flex items-center gap-1">
                          <Eye size={11} /> {p.views}
                        </span>
                        <span className="flex items-center gap-1">
                          <ShoppingBag size={11} /> {p.sales} sold
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1 h-7 text-xs border-stone-200 gap-1">
                          <Edit2 size={11} /> Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1 h-7 text-xs border-stone-200 gap-1">
                          <Eye size={11} /> View
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* ── Bottom grid: orders + reviews ── */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              {/* Recent Orders */}
              <section className="lg:col-span-3">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-stone-800">
                    Recent Orders
                  </h2>
                  <button className="text-xs text-[#5f230c] font-medium flex items-center gap-0.5 hover:underline">
                    View all <ChevronRight size={13} />
                  </button>
                </div>
                <Card className="bg-white border-0 ring-1 ring-stone-200 shadow-sm overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-stone-100 bg-stone-50/60">
                          <th className="text-left px-4 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">
                            Order
                          </th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">
                            Buyer
                          </th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">
                            Amount
                          </th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">
                            Status
                          </th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">
                            Date
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {ORDERS.map((o, i) => (
                          <tr
                            key={o.id}
                            className={`border-b border-stone-100 hover:bg-stone-50/50 transition-colors ${i === ORDERS.length - 1 ? "border-0" : ""}`}>
                            <td className="px-4 py-3 font-mono text-xs font-medium text-[#5f230c]">
                              {o.id}
                            </td>
                            <td className="px-4 py-3 text-stone-700">
                              {o.buyer}
                            </td>
                            <td className="px-4 py-3 font-semibold text-stone-800">
                              {o.amount.toLocaleString()} ETB
                            </td>
                            <td className="px-4 py-3">
                              <StatusBadge
                                status={o.status as keyof typeof STATUS_CONFIG}
                              />
                            </td>
                            <td className="px-4 py-3 text-xs text-stone-400">
                              {o.date}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </section>

              {/* Customer Reviews */}
              <section className="lg:col-span-2">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-stone-800">Reviews</h2>
                  <div className="flex items-center gap-1.5">
                    <StarRating rating={5} size={13} />
                    <span className="text-sm font-bold text-stone-700">
                      4.9
                    </span>
                  </div>
                </div>
                <div className="space-y-3">
                  {REVIEWS.map((r, i) => (
                    <Card
                      key={i}
                      className="bg-white border-0 ring-1 ring-stone-200 shadow-sm">
                      <CardContent className="py-4">
                        <div className="flex items-start gap-3">
                          <Avatar className="h-8 w-8 shrink-0">
                            <AvatarFallback className="bg-amber-100 text-amber-700 text-xs font-bold">
                              {r.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-0.5">
                              <p className="text-sm font-semibold text-stone-800">
                                {r.buyer}
                              </p>
                              <span className="text-[10px] text-stone-400 shrink-0">
                                {r.date}
                              </span>
                            </div>
                            <p className="text-[10px] text-stone-400 mb-1.5">
                              {r.product}
                            </p>
                            <StarRating rating={r.rating} size={12} />
                            <p className="text-xs text-stone-600 mt-1.5 leading-relaxed line-clamp-3">
                              {r.text}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            </div>

            {/* ── Services & Custom Orders ── */}
            <section>
              <Card className="bg-gradient-to-br from-[#5f230c] to-[#9a3912] border-0 overflow-hidden">
                <CardContent className="flex flex-col sm:flex-row items-center gap-6 py-8 px-6">
                  <div className="flex-1 text-white">
                    <Badge className="bg-amber-400/20 text-amber-200 border border-amber-400/30 text-xs mb-3">
                      Services &amp; Custom Orders
                    </Badge>
                    <h3 className="text-xl font-bold mb-2">
                      Accept Custom Requests
                    </h3>
                    <p className="text-white/75 text-sm mb-4 leading-relaxed">
                      Looking for a specific color palette or a custom size that
                      fits your home? You can enable custom embroidery and
                      bespoke tailored requests to your space.
                    </p>
                    <ul className="space-y-1.5 mb-5 text-sm text-white/80">
                      {[
                        "Custom embroidery and sizes (S–XXXL)",
                        "Personalized gift options",
                        "Bulk wedding items and services",
                      ].map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <CheckCircle
                            size={14}
                            className="text-amber-400 shrink-0"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <Button className="bg-amber-400 text-[#5f230c] hover:bg-amber-500 font-semibold gap-2">
                      <MessageSquare size={15} /> Request Custom Quote
                    </Button>
                  </div>
                  <div className="hidden sm:flex shrink-0 h-40 w-48 rounded-xl bg-amber-200/20 items-center justify-center">
                    <Package size={64} className="text-amber-200/40" />
                  </div>
                </CardContent>
              </Card>
            </section>
          </div>
          <div className="h-8" />
        </div>
      </div>
    </div>
  );
}
