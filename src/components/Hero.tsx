import Link from "next/link";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative w-full min-h-[580px] flex items-end pb-16 overflow-hidden">
      {/* Background image */}
      <img
        src="/images/hero.svg"
        alt="Artisan women crafting"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Dark gradient overlay — stronger at bottom-left for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 w-full">
        <p className="text-[#F4A44A] text-xs font-semibold uppercase tracking-widest mb-3">
          Empowering Local Artisans
        </p>
        <h1 className="text-white text-4xl md:text-5xl font-bold leading-tight mb-4 max-w-lg font-serif">
          Turn Handmade
          <br />
          Skills Into Income
        </h1>
        <p className="text-white/80 text-sm leading-relaxed mb-7 max-w-sm">
          Discover beautiful handmade products and support talented women
          creators in Ethiopia and beyond. We bridge the gap between traditional
          craft and the global market.
        </p>

        <div className="flex items-center gap-3 flex-wrap mb-8">
          <Link href="/register">
            <Button className="bg-[#5D2A12] hover:bg-[#4A210E] text-white rounded-full px-6 h-10 text-sm font-medium">
              Start Selling
            </Button>
          </Link>
          <Link href="/products">
            <Button
              variant="outline"
              className="border-white/60 text-white hover:bg-white/10 rounded-full px-6 h-10 text-sm font-medium bg-transparent">
              Explore Products
            </Button>
          </Link>
        </div>

        {/* Social proof */}
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {["bg-amber-400", "bg-rose-400", "bg-[#5D2A12]"].map((color, i) => (
              <div
                key={i}
                className={`w-8 h-8 rounded-full border-2 border-white ${color} flex items-center justify-center text-white text-xs font-bold`}>
                {i === 2 ? "+5k" : ""}
              </div>
            ))}
          </div>
          <p className="text-white/80 text-xs">
            Joined by <span className="font-semibold text-white">5,000+</span>{" "}
            women creators this month
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
