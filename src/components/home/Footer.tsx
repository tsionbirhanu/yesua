import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-[#4e1f08] py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <Image
                src="/images/logo.svg"
                alt="Yesua Logo"
                width={36}
                height={36}
                className="object-contain"
              />
              <span className="text-white font-bold text-sm">
                YesuaHandleEmpower
              </span>
            </div>
            <p className="text-white/50 text-xs leading-relaxed">
              A digital marketplace empowering women artisans to sell their
              handmade crafts — crochet, jewelry, traditional dress, and more —
              to customers everywhere.
            </p>
          </div>

          {/* Marketplace */}
          <div>
            <h4 className="text-white text-xs font-semibold uppercase tracking-widest mb-4">
              Marketplace
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Shop All", href: "/products" },
                { label: "Crochet", href: "/products?category=Crochet" },
                { label: "Gabi", href: "/products?category=Gabi" },
                { label: "Handmade Jewelry", href: "/products?category=Handmade+Jewelry" },
                { label: "Traditional Dress", href: "/products?category=Traditional+Dress+-+Women" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-white/50 text-xs hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white text-xs font-semibold uppercase tracking-widest mb-4">
              Support
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Help Center", href: "/contact" },
                { label: "How It Works", href: "/about" },
                { label: "Become a Seller", href: "/register/seller" },
                { label: "Become an Agent", href: "/register/agent" },
                { label: "Contact Us", href: "/contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-white/50 text-xs hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-white text-xs font-semibold uppercase tracking-widest mb-4">
              Connect
            </h4>
            <p className="text-white/40 text-xs mb-3 leading-relaxed">
              Follow us to discover handmade treasures from Ethiopian women artisans.
            </p>
            <div className="flex gap-3">
              {[
                { label: "fb", href: "https://facebook.com" },
                { label: "tg", href: "https://t.me" },
                { label: "ig", href: "https://instagram.com" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/25 transition-colors"
                >
                  <span className="text-white/70 text-[10px] uppercase font-bold">
                    {s.label}
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-6">
              <h4 className="text-white text-xs font-semibold uppercase tracking-widest mb-3">
                Start Selling
              </h4>
              <Link
                href="/register/seller"
                className="inline-block bg-white/10 hover:bg-white/20 text-white text-xs px-4 py-2 rounded-full transition-colors border border-white/20"
              >
                Open Your Shop →
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Image
              src="/images/logo.svg"
              alt="Yesua"
              width={20}
              height={20}
              className="object-contain opacity-50"
            />
            <p className="text-white/30 text-xs">
              © {new Date().getFullYear()} YesuaHandleEmpower. All rights reserved.
            </p>
          </div>
          <div className="flex gap-5">
            <Link
              href="#"
              className="text-white/30 text-xs hover:text-white/60 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-white/30 text-xs hover:text-white/60 transition-colors"
            >
              Terms of Service
            </Link>
            <span className="text-white/20 text-xs">
              Made with ❤️ in Ethiopia
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;