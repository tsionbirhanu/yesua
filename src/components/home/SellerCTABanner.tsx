import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SellerCTABanner() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-r from-[#5f230c] via-[#7a2e0f] to-[#9a3912]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left text */}
          <div className="text-white text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-3">
              Ready to Start Selling?
            </h2>
            <p className="text-white/75 text-lg max-w-xl leading-relaxed">
              Join 500+ verified sellers on YESUA. Get approved by our admin
              team and start earning from your artisan products today.
            </p>
          </div>

          {/* Right buttons */}
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <Link
              href="/signup"
              className="flex items-center justify-center gap-2 bg-amber-400 text-[#5f230c] font-bold px-7 py-3.5 rounded-2xl hover:bg-amber-300 hover:scale-[1.02] transition-all shadow-lg text-sm w-full sm:w-auto">
              Register as Seller
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/signup"
              className="flex items-center justify-center gap-2 border-2 border-white/40 text-white font-semibold px-7 py-3.5 rounded-2xl hover:bg-white/10 hover:border-white/60 transition-all text-sm w-full sm:w-auto">
              Register as Agent
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
