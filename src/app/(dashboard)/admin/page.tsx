"use client";

import { useState } from "react";
import {
  Users,
  ShoppingBag,
  BarChart2,
  Bell,
  Menu,
  X,
  Settings,
  LogOut,
  ChevronRight,
  CheckCircle,
  Clock,
  AlertCircle,
  Package,
  DollarSign,
  TrendingUp,
  Shield,
  Search,
  Eye,
  ThumbsUp,
  ThumbsDown,
  User,
  Store,
  Zap,
  FileText,
  Filter,
  MoreHorizontal,
  Activity,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const NAV_ITEMS = [
  { icon: BarChart2, label: "Overview", active: true },
  { icon: Users, label: "Users" },
  { icon: Store, label: "Sellers" },
  { icon: Zap, label: "Agents" },
  { icon: Package, label: "Products" },
  { icon: ShoppingBag, label: "Orders" },
  { icon: Shield, label: "Verifications" },
  { icon: DollarSign, label: "Payments" },
  { icon: FileText, label: "Reports" },
  { icon: Settings, label: "Settings" },
];

const PENDING_VERIFICATIONS = [
  {
    id: "VA-001",
    name: "Hana Solomon",
    type: "seller",
    shop: "Hana Home & Spice",
    location: "Dire Dawa",
    phone: "+251944100014",
    submitted: "Mar 4, 2026",
    nationalId: "ETH-NAT-S004",
    avatar: "HS",
    bg: "bg-orange-100",
    category: "Home Decor & Food",
  },
  {
    id: "VA-002",
    name: "Miriam Kebede",
    type: "seller",
    shop: "Miriam Pottery Works",
    location: "Axum, Tigray",
    phone: "+251912345678",
    submitted: "Mar 5, 2026",
    nationalId: "ETH-NAT-S005",
    avatar: "MK",
    bg: "bg-blue-100",
    category: "Pottery",
  },
  {
    id: "VA-003",
    name: "Yeshi Alemu",
    type: "agent",
    shop: "Yeshi Digital Agency",
    location: "Hawassa",
    phone: "+251987654321",
    submitted: "Mar 6, 2026",
    nationalId: "ETH-NAT-A003",
    avatar: "YA",
    bg: "bg-purple-100",
    category: "Agent",
  },
];

const RECENT_USERS = [
  {
    name: "Sara Ahmed",
    email: "sara@gmail.com",
    role: "buyer",
    joined: "Mar 6, 2026",
    status: "active",
    avatar: "SA",
    bg: "bg-sky-100",
  },
  {
    name: "Fatima Ali",
    email: "fatima@yesua.et",
    role: "seller",
    joined: "Feb 10, 2026",
    status: "active",
    avatar: "FA",
    bg: "bg-amber-100",
  },
  {
    name: "Selam Girma",
    email: "selam@yesua.et",
    role: "agent",
    joined: "Jan 22, 2026",
    status: "active",
    avatar: "SG",
    bg: "bg-emerald-100",
  },
  {
    name: "Tigist Haile",
    email: "tigist@yesua.et",
    role: "seller",
    joined: "Feb 8, 2026",
    status: "active",
    avatar: "TH",
    bg: "bg-stone-100",
  },
  {
    name: "Kofi Mensah",
    email: "kofi@gmail.com",
    role: "buyer",
    joined: "Mar 1, 2026",
    status: "active",
    avatar: "KM",
    bg: "bg-lime-100",
  },
  {
    name: "Liya Bekele",
    email: "liya@gmail.com",
    role: "buyer",
    joined: "Mar 3, 2026",
    status: "active",
    avatar: "LB",
    bg: "bg-rose-100",
  },
];

const RECENT_ORDERS = [
  {
    id: "ORD-2007",
    buyer: "Sara Ahmed",
    seller: "Fatima Ali",
    product: "Silver Bracelet",
    amount: 720,
    status: "pending",
    date: "Mar 6, 2026",
  },
  {
    id: "ORD-2006",
    buyer: "Liya Bekele",
    seller: "Fatima Ali",
    product: "Habesha Kemis",
    amount: 1200,
    status: "confirmed",
    date: "Mar 5, 2026",
  },
  {
    id: "ORD-2005",
    buyer: "Kofi Mensah",
    seller: "Fatima Ali",
    product: "Coptic Cross Necklace",
    amount: 1500,
    status: "shipped",
    date: "Mar 4, 2026",
  },
  {
    id: "ORD-2004",
    buyer: "Amira Tadesse",
    seller: "Hana Solomon",
    product: "Organic Berbere ×3",
    amount: 540,
    status: "pending",
    date: "Mar 6, 2026",
  },
  {
    id: "ORD-2002",
    buyer: "Kofi Mensah",
    seller: "Tigist Haile",
    product: "Traditional Jebena ×2",
    amount: 760,
    status: "delivered",
    date: "Feb 25, 2026",
  },
  {
    id: "ORD-2001",
    buyer: "Amira Tadesse",
    seller: "Fatima Ali",
    product: "Handwoven Gabi",
    amount: 850,
    status: "delivered",
    date: "Feb 28, 2026",
  },
];

const PLATFORM_STATS = [
  {
    label: "Total Users",
    value: "3,240",
    change: "+128 this week",
    positive: true,
    icon: Users,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    label: "Active Sellers",
    value: "486",
    change: "+12 this week",
    positive: true,
    icon: Store,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    label: "Monthly Revenue",
    value: "248K ETB",
    change: "+18% vs last month",
    positive: true,
    icon: DollarSign,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    label: "Pending Verifications",
    value: "3",
    change: "Needs review",
    positive: false,
    icon: Shield,
    color: "text-red-500",
    bg: "bg-red-50",
  },
  {
    label: "Total Products",
    value: "1,842",
    change: "+67 this week",
    positive: true,
    icon: Package,
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    label: "Orders Today",
    value: "84",
    change: "+11% vs yesterday",
    positive: true,
    icon: ShoppingBag,
    color: "text-[#5f230c]",
    bg: "bg-orange-50",
  },
];

const STATUS_CONFIG = {
  delivered: { label: "Delivered", color: "bg-emerald-100 text-emerald-700" },
  shipped: { label: "Shipped", color: "bg-blue-100 text-blue-700" },
  confirmed: { label: "Confirmed", color: "bg-amber-100 text-amber-700" },
  pending: { label: "Pending", color: "bg-stone-100 text-stone-600" },
  active: { label: "Active", color: "bg-emerald-100 text-emerald-700" },
} as const;

const ROLE_CONFIG = {
  buyer: { color: "bg-sky-100 text-sky-700", label: "Buyer" },
  seller: { color: "bg-amber-100 text-amber-700", label: "Seller" },
  agent: { color: "bg-purple-100 text-purple-700", label: "Agent" },
  admin: { color: "bg-red-100 text-red-700", label: "Admin" },
} as const;

function StatusBadge({ status }: { status: keyof typeof STATUS_CONFIG }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center text-xs font-medium px-2 py-0.5 rounded-full ${cfg.color}`}>
      {cfg.label}
    </span>
  );
}

function RoleBadge({ role }: { role: keyof typeof ROLE_CONFIG }) {
  const cfg = ROLE_CONFIG[role];
  return (
    <span
      className={`inline-flex items-center text-xs font-medium px-2 py-0.5 rounded-full ${cfg.color}`}>
      {cfg.label}
    </span>
  );
}

// Simple bar chart using divs
const WEEKLY_REVENUE = [42, 55, 38, 71, 60, 88, 75];
const WEEKLY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function AdminDashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("Overview");
  const [verifications, setVerifications] = useState(PENDING_VERIFICATIONS);

  function handleVerification(id: string, action: "approve" | "reject") {
    setVerifications((prev) => prev.filter((v) => v.id !== id));
  }

  const maxRevenue = Math.max(...WEEKLY_REVENUE);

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
              YA
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate">Yesua Admin</p>
            <span className="text-[10px] text-amber-300 bg-amber-400/20 px-1.5 py-0.5 rounded">
              Super Admin
            </span>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {NAV_ITEMS.map(({ icon: Icon, label }) => (
            <button
              key={label}
              onClick={() => setActiveNav(label)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                ${activeNav === label ? "bg-white/15 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"}`}>
              <Icon size={18} />
              {label}
              {label === "Verifications" && verifications.length > 0 && (
                <span className="ml-auto text-[10px] bg-red-500 text-white font-bold px-1.5 py-0.5 rounded-full">
                  {verifications.length}
                </span>
              )}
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
          <div className="relative flex-1 max-w-sm hidden sm:block">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
            />
            <Input
              placeholder="Search users, orders, products…"
              className="pl-9 h-9 bg-stone-50 border-stone-200 text-sm"
            />
          </div>
          <div className="ml-auto flex items-center gap-3">
            <button className="relative p-2 rounded-full hover:bg-stone-100">
              <Bell size={20} className="text-stone-600" />
              {verifications.length > 0 && (
                <span className="absolute top-1 right-1 h-4 w-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {verifications.length}
                </span>
              )}
            </button>
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-amber-400 text-[#5f230c] font-bold text-xs">
                YA
              </AvatarFallback>
            </Avatar>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {/* ── Page header ── */}
          <div className="bg-gradient-to-r from-[#5f230c] via-[#7a2e0f] to-amber-800 px-6 py-6">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
              <div className="text-white">
                <div className="flex items-center gap-2 mb-1">
                  <Shield size={20} className="text-amber-300" />
                  <h1 className="text-xl font-bold">Admin Dashboard</h1>
                </div>
                <p className="text-white/70 text-sm">
                  Thursday, March 6, 2026 · Platform overview
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 gap-1.5 text-xs hidden sm:flex">
                  <FileText size={13} /> Export Report
                </Button>
                <Button
                  size="sm"
                  className="bg-amber-400 text-[#5f230c] hover:bg-amber-500 font-semibold gap-1.5 text-xs">
                  <Activity size={13} /> Live Monitor
                </Button>
              </div>
            </div>
          </div>

          {/* ── Stats grid ── */}
          <div className="max-w-6xl mx-auto px-6 -mt-5">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {PLATFORM_STATS.map((s) => (
                <Card
                  key={s.label}
                  className="bg-white shadow-sm border-0 ring-1 ring-stone-200">
                  <CardContent className="py-4 px-3">
                    <div className={`${s.bg} p-2 rounded-lg w-fit mb-2`}>
                      <s.icon size={16} className={s.color} />
                    </div>
                    <p className="text-lg font-bold text-stone-800 leading-tight">
                      {s.value}
                    </p>
                    <p className="text-[10px] text-stone-500 leading-tight mt-0.5">
                      {s.label}
                    </p>
                    <p
                      className={`text-[10px] font-medium mt-1 ${s.positive ? "text-emerald-600" : "text-red-500"}`}>
                      {s.change}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="max-w-6xl mx-auto px-6 py-6 space-y-6">
            {/* ── Main grid: chart + verifications ── */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              {/* Revenue Bar Chart */}
              <Card className="lg:col-span-3 bg-white border-0 ring-1 ring-stone-200 shadow-sm">
                <CardHeader className="border-b border-stone-100">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base font-bold text-stone-800">
                      Weekly Revenue
                    </CardTitle>
                    <Badge className="bg-emerald-100 text-emerald-700 border-0 text-xs font-medium">
                      +18% vs last week
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-6 pb-4">
                  {/* Bar chart */}
                  <div className="flex items-end justify-between gap-2 h-40">
                    {WEEKLY_REVENUE.map((v, i) => (
                      <div
                        key={i}
                        className="flex-1 flex flex-col items-center gap-1">
                        <span className="text-[9px] text-stone-400 font-medium">
                          {v}K
                        </span>
                        <div
                          className="w-full rounded-t-md bg-amber-100 relative overflow-hidden"
                          style={{
                            height: `${(v / maxRevenue) * 100}%`,
                            minHeight: 8,
                          }}>
                          <div
                            className="absolute inset-0 rounded-t-md bg-[#5f230c]"
                            style={{
                              height: `${(v / maxRevenue) * 100}%`,
                              minHeight: 8,
                            }}
                          />
                        </div>
                        <span className="text-[9px] text-stone-400">
                          {WEEKLY_LABELS[i]}
                        </span>
                      </div>
                    ))}
                  </div>
                  <Separator className="mt-4 mb-3" />
                  <div className="flex justify-between text-xs text-stone-500">
                    <span>
                      Total this week:{" "}
                      <strong className="text-stone-800">429K ETB</strong>
                    </span>
                    <span>
                      Avg/day:{" "}
                      <strong className="text-stone-800">61.3K ETB</strong>
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* Quick stats pills */}
              <div className="lg:col-span-2 flex flex-col gap-4">
                <Card className="bg-white border-0 ring-1 ring-stone-200 shadow-sm flex-1">
                  <CardHeader className="border-b border-stone-100 pb-3">
                    <CardTitle className="text-base font-bold text-stone-800">
                      Platform Health
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-4 space-y-3">
                    {[
                      {
                        label: "Server Uptime",
                        value: "99.98%",
                        positive: true,
                      },
                      {
                        label: "API Response (avg)",
                        value: "142 ms",
                        positive: true,
                      },
                      {
                        label: "Failed Payments",
                        value: "0.4%",
                        positive: true,
                      },
                      {
                        label: "Open Support Tickets",
                        value: "7",
                        positive: false,
                      },
                      {
                        label: "Spam Listings Flagged",
                        value: "3",
                        positive: false,
                      },
                    ].map((m) => (
                      <div
                        key={m.label}
                        className="flex items-center justify-between">
                        <span className="text-xs text-stone-500">
                          {m.label}
                        </span>
                        <span
                          className={`text-xs font-bold ${m.positive ? "text-emerald-600" : "text-amber-600"}`}>
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Role breakdown */}
                <Card className="bg-white border-0 ring-1 ring-stone-200 shadow-sm">
                  <CardContent className="py-4">
                    <p className="text-xs font-bold text-stone-600 mb-3 uppercase tracking-wide">
                      User Breakdown
                    </p>
                    {[
                      {
                        role: "Buyers",
                        count: 2680,
                        pct: 82,
                        color: "bg-sky-400",
                      },
                      {
                        role: "Sellers",
                        count: 486,
                        pct: 15,
                        color: "bg-amber-500",
                      },
                      {
                        role: "Agents",
                        count: 72,
                        pct: 2,
                        color: "bg-purple-500",
                      },
                      { role: "Admins", count: 2, pct: 1, color: "bg-red-500" },
                    ].map((r) => (
                      <div key={r.role} className="mb-2 last:mb-0">
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-stone-600">{r.role}</span>
                          <span className="text-stone-500 font-medium">
                            {r.count.toLocaleString()}
                          </span>
                        </div>
                        <div className="h-1.5 bg-stone-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${r.color} rounded-full`}
                            style={{ width: `${r.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* ── Pending Verifications ── */}
            {verifications.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-stone-800">
                      Pending Verifications
                    </h2>
                    <span className="h-5 w-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                      {verifications.length}
                    </span>
                  </div>
                  <button className="text-xs text-[#5f230c] font-medium flex items-center gap-0.5 hover:underline">
                    View all <ChevronRight size={13} />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {verifications.map((v) => (
                    <Card
                      key={v.id}
                      className="bg-white border-0 ring-1 ring-amber-200 shadow-sm hover:shadow-md transition-shadow">
                      <CardContent className="py-5">
                        <div className="flex items-start gap-3 mb-4">
                          <Avatar
                            className={`h-11 w-11 ${v.bg} ring-2 ring-stone-200 shrink-0`}>
                            <AvatarFallback className="text-stone-700 font-bold text-sm">
                              {v.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 mb-0.5">
                              <p className="font-semibold text-stone-800 text-sm">
                                {v.name}
                              </p>
                              <span
                                className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                                  v.type === "seller"
                                    ? "bg-amber-100 text-amber-700"
                                    : "bg-purple-100 text-purple-700"
                                }`}>
                                {v.type}
                              </span>
                            </div>
                            <p className="text-xs text-stone-500 truncate">
                              {v.shop}
                            </p>
                            <p className="text-[11px] text-stone-400 mt-0.5">
                              {v.location}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-1.5 mb-4 text-xs text-stone-500">
                          <div className="flex justify-between">
                            <span>National ID</span>
                            <span className="font-mono text-stone-700">
                              {v.nationalId}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Phone</span>
                            <span className="text-stone-700">{v.phone}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Submitted</span>
                            <span className="text-stone-700">
                              {v.submitted}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Category</span>
                            <span className="text-stone-700">{v.category}</span>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            className="flex-1 h-8 bg-emerald-600 hover:bg-emerald-700 text-white text-xs gap-1.5"
                            onClick={() => handleVerification(v.id, "approve")}>
                            <ThumbsUp size={12} /> Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1 h-8 border-red-200 text-red-600 hover:bg-red-50 text-xs gap-1.5"
                            onClick={() => handleVerification(v.id, "reject")}>
                            <ThumbsDown size={12} /> Reject
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-8 w-8 p-0 border-stone-200">
                            <Eye size={13} className="text-stone-500" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            )}

            {/* ── Bottom grid: orders + users ── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Recent Orders */}
              <section className="lg:col-span-2">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-stone-800">
                    Recent Orders
                  </h2>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-stone-200 text-stone-600 gap-1.5 h-8 text-xs">
                    <Filter size={12} /> Filter
                  </Button>
                </div>
                <Card className="bg-white border-0 ring-1 ring-stone-200 shadow-sm overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-stone-100 bg-stone-50/70">
                          {[
                            "Order ID",
                            "Buyer",
                            "Seller",
                            "Amount",
                            "Status",
                            "Date",
                          ].map((h) => (
                            <th
                              key={h}
                              className="text-left px-4 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wide whitespace-nowrap">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {RECENT_ORDERS.map((o, i) => (
                          <tr
                            key={o.id}
                            className={`border-b border-stone-100 hover:bg-stone-50/50 transition-colors ${i === RECENT_ORDERS.length - 1 ? "border-0" : ""}`}>
                            <td className="px-4 py-3 font-mono text-xs font-medium text-[#5f230c]">
                              {o.id}
                            </td>
                            <td className="px-4 py-3 text-xs text-stone-700 whitespace-nowrap">
                              {o.buyer}
                            </td>
                            <td className="px-4 py-3 text-xs text-stone-500 whitespace-nowrap">
                              {o.seller}
                            </td>
                            <td className="px-4 py-3 font-semibold text-stone-800 text-sm whitespace-nowrap">
                              {o.amount.toLocaleString()} ETB
                            </td>
                            <td className="px-4 py-3">
                              <StatusBadge
                                status={o.status as keyof typeof STATUS_CONFIG}
                              />
                            </td>
                            <td className="px-4 py-3 text-xs text-stone-400 whitespace-nowrap">
                              {o.date}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </section>

              {/* Recent Users */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-stone-800">
                    Recent Users
                  </h2>
                  <button className="text-xs text-[#5f230c] font-medium flex items-center gap-0.5 hover:underline">
                    Manage <ChevronRight size={13} />
                  </button>
                </div>
                <div className="space-y-2">
                  {RECENT_USERS.map((u, i) => (
                    <Card
                      key={i}
                      className="bg-white border-0 ring-1 ring-stone-200 shadow-sm">
                      <CardContent className="flex items-center gap-3 py-3 px-4">
                        <Avatar className={`h-9 w-9 ${u.bg} shrink-0`}>
                          <AvatarFallback className="text-stone-700 font-bold text-xs">
                            {u.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-stone-800 truncate">
                            {u.name}
                          </p>
                          <p className="text-[10px] text-stone-400 truncate">
                            {u.email}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <RoleBadge
                            role={u.role as keyof typeof ROLE_CONFIG}
                          />
                          <p className="text-[10px] text-stone-400 mt-0.5">
                            {u.joined}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            </div>

            {/* ── Quick Actions ── */}
            <section>
              <h2 className="text-lg font-bold text-stone-800 mb-4">
                Quick Actions
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  {
                    label: "Verify Sellers",
                    desc: `${verifications.filter((v) => v.type === "seller").length} pending`,
                    icon: Store,
                    color: "text-amber-600",
                    bg: "bg-amber-50",
                    border: "ring-amber-200",
                  },
                  {
                    label: "Manage Orders",
                    desc: "84 orders today",
                    icon: ShoppingBag,
                    color: "text-[#5f230c]",
                    bg: "bg-orange-50",
                    border: "ring-orange-200",
                  },
                  {
                    label: "View Reports",
                    desc: "Export CSV / PDF",
                    icon: FileText,
                    color: "text-blue-600",
                    bg: "bg-blue-50",
                    border: "ring-blue-200",
                  },
                  {
                    label: "User Management",
                    desc: "3,240 total users",
                    icon: Users,
                    color: "text-purple-600",
                    bg: "bg-purple-50",
                    border: "ring-purple-200",
                  },
                ].map((a) => (
                  <Card
                    key={a.label}
                    className={`bg-white border-0 ring-1 ${a.border} shadow-sm hover:shadow-md transition-shadow cursor-pointer`}>
                    <CardContent className="py-5 text-center">
                      <div
                        className={`${a.bg} p-3 rounded-xl w-fit mx-auto mb-3`}>
                        <a.icon size={22} className={a.color} />
                      </div>
                      <p className="text-sm font-semibold text-stone-800">
                        {a.label}
                      </p>
                      <p className="text-xs text-stone-400 mt-0.5">{a.desc}</p>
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
