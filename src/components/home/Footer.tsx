import Link from "next/link";
import { Store, Facebook, Instagram, Twitter } from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/marketplace" },
  { label: "About Us", href: "/" },
  { label: "Contact", href: "/" },
];

const SELLER_LINKS = [
  { label: "Register as Seller", href: "/signup" },
  { label: "Register as Agent", href: "/signup" },
  { label: "Seller Dashboard", href: "/seller" },
  { label: "Agent Dashboard", href: "/agent" },
];

const SUPPORT_LINKS = [
  { label: "Help Center", href: "/" },
  { label: "Terms of Service", href: "/" },
  { label: "Privacy Policy", href: "/" },
  { label: "Report an Issue", href: "/" },
];

export default function HomeFooter() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* 4-col grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
          {/* Col 1 — Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="h-9 w-9 bg-[#5f230c] rounded-xl flex items-center justify-center">
                <Store size={18} className="text-amber-400" />
              </div>
              <span className="text-xl font-extrabold text-white">YESUA</span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400 max-w-xs">
              Ethiopia&apos;s trusted marketplace connecting buyers, sellers,
              and agents across the country.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="h-9 w-9 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:bg-[#5f230c] hover:text-white transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-gray-400 hover:text-amber-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Sellers & Agents */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">
              For Sellers &amp; Agents
            </h4>
            <ul className="space-y-2.5">
              {SELLER_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-gray-400 hover:text-amber-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Support */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">
              Support
            </h4>
            <ul className="space-y-2.5">
              {SUPPORT_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-gray-400 hover:text-amber-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider + bottom bar */}
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>© 2026 YESUA. All rights reserved.</p>
          <p>Made with ❤️ in Ethiopia</p>
        </div>
      </div>
    </footer>
  );
}
