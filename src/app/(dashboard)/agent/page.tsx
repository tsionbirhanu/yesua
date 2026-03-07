"use client";

import { useState } from "react";
import {
  Users,
  ShoppingBag,
  BarChart2,
  Star,
  Bell,
  Menu,
  X,
  Settings,
  LogOut,
  ChevronRight,
  MapPin,
  Award,
  TrendingUp,
  Package,
  Eye,
  Edit2,
  CheckCircle,
  Clock,
  AlertCircle,
  DollarSign,
  Plus,
  Phone,
  MessageSquare,
  Search,
  Link2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";

const NAV_ITEMS = [
  { icon: BarChart2, label: "Dashboard", active: true },
  { icon: Users, label: "My Sellers" },
  { icon: Package, label: "Products" },
  { icon: ShoppingBag, label: "Orders" },
  { icon: DollarSign, label: "Commissions" },
  { icon: TrendingUp, label: "Analytics" },
  { icon: Settings, label: "Settings" },
];

const MANAGED_SELLERS = [
  {
    id: "S01",
    name: "Fatima Ali",
    shop: "Fatima Handcraft Studio",
    location: "Addis Ababa, Bole",
    phone: "+251911100011",
    category: "Textiles & Jewelry",
    products: 6,
    totalSales: 850,
    verified: true,
    rating: 4.9,
    avatar: "FA",
    bg: "bg-amber-100",
    recentOrder: "Mar 5, 2026",
  },
  {
    id: "S02",
    name: "Tigist Haile",
    shop: "Tigist Clay & Weave",
    location: "Bahir Dar, Amhara",
    phone: "+251922100012",
    category: "Pottery & Basketry",
    products: 10,
    totalSales: 620,
    verified: true,
    rating: 4.8,
    avatar: "TH",
    bg: "bg-stone-100",
    recentOrder: "Mar 3, 2026",
  },
];

const ORDERS = [
  {
    id: "ORD-2001",
    buyer: "Amira Tadesse",
    seller: "Fatima Ali",
    product: "Handwoven Gabi",
    amount: 850,
    commission: 85,
    status: "delivered",
    date: "Feb 28, 2026",
  },
  {
    id: "ORD-2002",
    buyer: "Kofi Mensah",
    seller: "Tigist Haile",
    product: "Traditional Jebena (×2)",
    amount: 760,
    commission: 76,
    status: "delivered",
    date: "Feb 25, 2026",
  },
  {
    id: "ORD-2005",
    buyer: "Sara Ahmed",
    seller: "Fatima Ali",
    product: "Coptic Cross Necklace",
    amount: 1500,
    commission: 150,
    status: "shipped",
    date: "Mar 4, 2026",
  },
  {
    id: "ORD-2007",
    buyer: "Meron Tesfaye",
    seller: "Fatima Ali",
    product: "Silver Bracelet",
    amount: 720,
    commission: 72,
    status: "confirmed",
    date: "Mar 5, 2026",
  },
];

const PRODUCTS = [
  {
    name: "Ethiopian Handwoven Gabi",
    seller: "Fatima Ali",
    price: 850,
    sales: 18,
    status: "active",
    bg: "from-amber-100 to-amber-200",
  },
  {
    name: "Coptic Cross Necklace",
    seller: "Fatima Ali",
    price: 1500,
    sales: 31,
    status: "active",
    bg: "from-stone-100 to-stone-200",
  },
  {
    name: "Traditional Jebena",
    seller: "Tigist Haile",
    price: 380,
    sales: 42,
    status: "active",
    bg: "from-amber-50 to-stone-100",
  },
  {
    name: "Large Mesob Basket",
    seller: "Tigist Haile",
    price: 650,
    sales: 14,
    status: "active",
    bg: "from-lime-100 to-emerald-100",
  },
];

const STATUS_CONFIG = {
  delivered: { label: "Delivered", color: "bg-emerald-100 text-emerald-700" },
  shipped: { label: "Shipped", color: "bg-blue-100 text-blue-700" },
  confirmed: { label: "Confirmed", color: "bg-amber-100 text-amber-700" },
  pending: { label: "Pending", color: "bg-stone-100 text-stone-600" },
} as const;

function StatusBadge({ status }: { status: keyof typeof STATUS_CONFIG }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center text-xs font-medium px-2.5 py-0.5 rounded-full ${cfg.color}`}>
      {cfg.label}
    </span>
  );
}

function StarRating({ rating, size = 12 }: { rating: number; size?: number }) {
  return (
    <span className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={
            i <= Math.floor(rating)
              ? "fill-amber-400 text-amber-400"
              : "text-stone-200"
          }
        />
      ))}
    </span>
  );
}

export default function AgentDashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("Dashboard");

  return (
    <div className="flex h-screen bg-[#faf7f4] overflow-hidden">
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
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <span className="text-xl font-bold tracking-wide">YESUA</span>
          <button className="lg:hidden" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
          <Avatar className="h-10 w-10 ring-2 ring-amber-400/60">
            <AvatarFallback className="bg-amber-400 text-[#5f230c] font-bold text-sm">
              SG
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate">Selam Girma</p>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="text-[10px] text-amber-300 bg-amber-400/20 px-1.5 py-0.5 rounded">
                Agent
              </span>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV_ITEMS.map(({ icon: Icon, label }) => (
            <button
              key={label}
              onClick={() => setActiveNav(label)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                ${activeNav === label ? "bg-white/15 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"}`}>
              <Icon size={18} />
              {label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/70 hover:text-white hover:bg-white/10 transition-colors">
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
              placeholder="Search sellers, products…"
              className="pl-9 h-9 bg-stone-50 border-stone-200 text-sm"
            />
          </div>
          <div className="ml-auto flex items-center gap-3">
            <Button
              size="sm"
              className="bg-[#5f230c] text-white hover:bg-[#7a2e0f] gap-1.5 text-xs hidden sm:flex">
              <Plus size={13} /> Add Product
            </Button>
            <button className="relative p-2 rounded-full hover:bg-stone-100">
              <Bell size={20} className="text-stone-600" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-amber-400 rounded-full" />
            </button>
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-amber-400 text-[#5f230c] font-bold text-xs">
                SG
              </AvatarFallback>
            </Avatar>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Profile banner */}
          <div className="bg-gradient-to-r from-[#5f230c] via-[#7a2e0f] to-amber-800 px-6 py-8">
            <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <Avatar className="h-20 w-20 ring-4 ring-amber-400/80 shrink-0">
                <AvatarFallback className="bg-amber-400 text-[#5f230c] text-2xl font-bold">
                  SG
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 text-white">
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-2xl font-bold">Selam Girma</h1>
                  <Badge className="bg-amber-400/20 text-amber-200 border border-amber-400/30 text-xs">
                    <Award size={11} className="mr-1" /> Verified Agent
                  </Badge>
                </div>
                <p className="text-amber-200 text-sm flex items-center gap-1 mb-2">
                  <MapPin size={13} /> Addis Ababa / Kirkos · 10% Commission
                  Rate
                </p>
                <p className="text-white/75 text-sm leading-relaxed max-w-xl">
                  Supporting artisan women in Addis Ababa and Bahir Dar —
                  helping low-literacy sellers list products, manage orders, and
                  grow their online businesses.
                </p>
              </div>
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
                  <Link2 size={14} /> Share Profile
                </Button>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="max-w-5xl mx-auto px-6 -mt-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                {
                  label: "Sellers Managed",
                  value: "2",
                  icon: Users,
                  color: "text-[#5f230c]",
                  bg: "bg-amber-50",
                  sub: "Active partnerships",
                },
                {
                  label: "Total Commission",
                  value: "4,850 ETB",
                  icon: DollarSign,
                  color: "text-emerald-600",
                  bg: "bg-emerald-50",
                  sub: "Lifetime earnings",
                },
                {
                  label: "Products Listed",
                  value: "16",
                  icon: Package,
                  color: "text-blue-600",
                  bg: "bg-blue-50",
                  sub: "On behalf of sellers",
                },
                {
                  label: "Orders Handled",
                  value: "94",
                  icon: ShoppingBag,
                  color: "text-purple-600",
                  bg: "bg-purple-50",
                  sub: "Total facilitated",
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
                      <p className="text-lg font-bold text-stone-800 leading-tight">
                        {s.value}
                      </p>
                      <p className="text-xs text-stone-500">{s.label}</p>
                      <p className="text-[10px] text-stone-400">{s.sub}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="max-w-5xl mx-auto px-6 py-6 space-y-8">
            {/* ── My Sellers ── */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-stone-800">My Sellers</h2>
                <Button
                  size="sm"
                  className="bg-[#5f230c] text-white hover:bg-[#7a2e0f] gap-1.5 text-xs">
                  <Plus size={13} /> Add Seller
                </Button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {MANAGED_SELLERS.map((s) => (
                  <Card
                    key={s.id}
                    className="bg-white border-0 ring-1 ring-stone-200 shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="py-5">
                      <div className="flex items-start gap-4">
                        <Avatar
                          className={`h-12 w-12 ${s.bg} ring-2 ring-stone-200 shrink-0`}>
                          <AvatarFallback className="text-[#5f230c] font-bold">
                            {s.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <p className="font-semibold text-stone-800">
                              {s.name}
                            </p>
                            {s.verified && (
                              <CheckCircle
                                size={14}
                                className="text-emerald-500 shrink-0"
                              />
                            )}
                          </div>
                          <p className="text-xs text-amber-700 font-medium mb-1">
                            {s.shop}
                          </p>
                          <p className="text-xs text-stone-400 flex items-center gap-1 mb-2">
                            <MapPin size={11} />
                            {s.location}
                          </p>
                          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-stone-500">
                            <span className="flex items-center gap-1">
                              <Package size={11} /> {s.products} products
                            </span>
                            <span className="flex items-center gap-1">
                              <ShoppingBag size={11} /> {s.totalSales} ETB sold
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-stone-100 flex flex-wrap items-center gap-2">
                        <div className="flex items-center gap-1.5 text-xs text-stone-500 mr-auto">
                          <StarRating rating={s.rating} size={11} />
                          <span className="font-medium">{s.rating}</span>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7 text-xs border-stone-200 gap-1">
                          <MessageSquare size={12} /> Message
                        </Button>
                        <Button
                          size="sm"
                          className="h-7 text-xs bg-[#5f230c] text-white hover:bg-[#7a2e0f] gap-1">
                          <Package size={12} /> Add Product
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* ── Products + Orders grid ── */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              {/* Listed Products */}
              <section className="lg:col-span-2">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-stone-800">
                    Products Listed
                  </h2>
                  <button className="text-xs text-[#5f230c] font-medium flex items-center gap-0.5 hover:underline">
                    View all <ChevronRight size={13} />
                  </button>
                </div>
                <div className="space-y-3">
                  {PRODUCTS.map((p, i) => (
                    <Card
                      key={i}
                      className="bg-white border-0 ring-1 ring-stone-200 shadow-sm">
                      <CardContent className="flex items-center gap-3 py-3">
                        <div
                          className={`h-12 w-12 rounded-lg bg-gradient-to-br ${p.bg} flex items-center justify-center shrink-0`}>
                          <Package size={18} className="text-stone-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-stone-800 truncate">
                            {p.name}
                          </p>
                          <p className="text-xs text-stone-400">
                            {p.seller} · {p.sales} sold
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-sm font-bold text-[#5f230c]">
                            {p.price.toLocaleString()} ETB
                          </p>
                          <span className="text-[10px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full font-medium">
                            Active
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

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
                            Seller
                          </th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">
                            Amount
                          </th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">
                            Commission
                          </th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide">
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {ORDERS.map((o, i) => (
                          <tr
                            key={o.id}
                            className={`border-b border-stone-100 hover:bg-stone-50/50 ${i === ORDERS.length - 1 ? "border-0" : ""}`}>
                            <td className="px-4 py-3">
                              <p className="font-mono text-xs font-medium text-[#5f230c]">
                                {o.id}
                              </p>
                              <p className="text-[10px] text-stone-400">
                                {o.date}
                              </p>
                            </td>
                            <td className="px-4 py-3 text-xs text-stone-600">
                              {o.seller}
                            </td>
                            <td className="px-4 py-3 font-semibold text-stone-800 text-sm">
                              {o.amount.toLocaleString()}
                            </td>
                            <td className="px-4 py-3">
                              <span className="text-xs font-bold text-emerald-600">
                                +{o.commission}
                              </span>
                              <span className="text-xs text-stone-400">
                                {" "}
                                ETB
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <StatusBadge
                                status={o.status as keyof typeof STATUS_CONFIG}
                              />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="px-4 py-3 bg-stone-50 border-t border-stone-100 flex justify-between items-center">
                    <p className="text-xs text-stone-500">
                      Total commission this month
                    </p>
                    <p className="text-sm font-bold text-emerald-600">
                      +383 ETB
                    </p>
                  </div>
                </Card>
              </section>
            </div>

            {/* ── Performance summary ── */}
            <section>
              <h2 className="text-lg font-bold text-stone-800 mb-4">
                Performance Overview
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  {
                    label: "This Month Orders",
                    value: "14",
                    change: "+3 vs last month",
                    positive: true,
                  },
                  {
                    label: "Conversion Rate",
                    value: "68%",
                    change: "+5% vs last month",
                    positive: true,
                  },
                  {
                    label: "Avg. Order Value",
                    value: "957 ETB",
                    change: "+112 ETB vs last month",
                    positive: true,
                  },
                  {
                    label: "Cancelled Orders",
                    value: "2",
                    change: "-1 vs last month",
                    positive: true,
                  },
                ].map((m) => (
                  <Card
                    key={m.label}
                    className="bg-white border-0 ring-1 ring-stone-200 shadow-sm">
                    <CardContent className="py-4">
                      <p className="text-2xl font-bold text-stone-800">
                        {m.value}
                      </p>
                      <p className="text-xs text-stone-500 mt-0.5">{m.label}</p>
                      <p
                        className={`text-xs font-medium mt-1 ${m.positive ? "text-emerald-600" : "text-red-500"}`}>
                        {m.change}
                      </p>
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
