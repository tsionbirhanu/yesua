import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-[#311304] py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">YA</span>
              </div>
              <span className="text-white font-bold text-sm">YesuaHandleEmpower</span>
            </div>
            <p className="text-white/50 text-xs leading-relaxed">
              A global marketplace that empowers women artisans to sell their craft, community, and commerce.
            </p>
          </div>

          {/* Marketplace */}
          <div>
            <h4 className="text-white text-xs font-semibold uppercase tracking-widest mb-4">Marketplace</h4>
            <ul className="space-y-2">
              {["Shop All", "New Arrivals", "Our Team", "Business Stories"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-white/50 text-xs hover:text-white transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white text-xs font-semibold uppercase tracking-widest mb-4">Support</h4>
            <ul className="space-y-2">
              {["Help Center", "Shipping Policy", "Return Policy", "Contact Us"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-white/50 text-xs hover:text-white transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-white text-xs font-semibold uppercase tracking-widest mb-4">Connect</h4>
            <div className="flex gap-3">
              {["fb", "tw", "ig"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <span className="text-white/60 text-[10px] uppercase font-bold">{s}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} YesuaHandleEmpower. All rights reserved.
          </p>
          <div className="flex gap-5">
            <Link href="#" className="text-white/30 text-xs hover:text-white/60">Privacy Policy</Link>
            <Link href="#" className="text-white/30 text-xs hover:text-white/60">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;