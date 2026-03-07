"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Store,
  Menu,
  X,
  ChevronDown,
  LogOut,
  LayoutDashboard,
  ShoppingCart,
} from "lucide-react";

interface StoredUser {
  id: string;
  email: string;
  full_name: string;
  role: string;
}

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/marketplace" },
  { label: "Categories", href: "/marketplace?filter=categories" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const DASHBOARD_MAP: Record<string, string> = {
  buyer: "/dashboard/buyer",
  seller: "/dashboard/seller",
  agent: "/dashboard/agent",
  admin: "/dashboard/admin",
};

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [user, setUser] = useState<StoredUser | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("yesua_user");
      if (stored) setUser(JSON.parse(stored));
    } catch {}
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleLogout() {
    localStorage.removeItem("yesua_user");
    setUser(null);
    setDropdownOpen(false);
    router.push("/login");
  }

  const dashboardPath = DASHBOARD_MAP[user?.role ?? ""] ?? "/";

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg shadow-black/5"
          : "bg-white/80 backdrop-blur-sm"
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* ── Logo ── */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="h-9 w-9 bg-[#5f230c] rounded-xl flex items-center justify-center shadow-sm">
              <Store size={18} className="text-amber-400" />
            </div>
            <span className="text-xl font-extrabold text-[#5f230c] tracking-tight">
              YESUA
            </span>
          </Link>

          {/* ── Center nav (desktop) ── */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "bg-amber-50 text-[#5f230c] font-semibold"
                    : "text-gray-600 hover:text-[#5f230c] hover:bg-amber-50"
                }`}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* ── Right auth (desktop) ── */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen((v) => !v)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-amber-50 transition-colors">
                  <div className="h-8 w-8 bg-[#5f230c] rounded-full flex items-center justify-center text-white text-sm font-bold ring-2 ring-amber-400/30">
                    {user.full_name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-medium text-gray-700 max-w-[120px] truncate">
                    {user.full_name}
                  </span>
                  <ChevronDown
                    size={14}
                    className={`text-gray-400 transition-transform ${
                      dropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {dropdownOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setDropdownOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl ring-1 ring-gray-100 py-2 z-50">
                      <Link
                        href={dashboardPath}
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-amber-50 hover:text-[#5f230c] transition-colors">
                        <LayoutDashboard size={15} /> My Dashboard
                      </Link>
                      <Link
                        href="/marketplace"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-amber-50 hover:text-[#5f230c] transition-colors">
                        <ShoppingCart size={15} /> Browse Products
                      </Link>
                      <div className="border-t border-gray-100 my-1.5" />
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors">
                        <LogOut size={15} /> Logout
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-4 py-2 text-sm font-semibold text-[#5f230c] border-2 border-[#5f230c] rounded-xl hover:bg-[#5f230c] hover:text-white transition-colors">
                  Login
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 text-sm font-semibold bg-[#5f230c] text-white rounded-xl hover:bg-[#7a2e0f] transition-colors shadow-sm">
                  Register
                </Link>
              </>
            )}
          </div>

          {/* ── Mobile hamburger ── */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-1 shadow-lg">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`block px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                pathname === link.href
                  ? "bg-amber-50 text-[#5f230c]"
                  : "text-gray-700 hover:bg-amber-50 hover:text-[#5f230c]"
              }`}>
              {link.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
            {user ? (
              <>
                <Link
                  href={dashboardPath}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:bg-amber-50">
                  <LayoutDashboard size={15} /> My Dashboard
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setMenuOpen(false);
                  }}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50">
                  <LogOut size={15} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="block text-center px-4 py-2.5 text-sm font-semibold text-[#5f230c] border-2 border-[#5f230c] rounded-xl">
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMenuOpen(false)}
                  className="block text-center px-4 py-2.5 text-sm font-semibold bg-[#5f230c] text-white rounded-xl">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
