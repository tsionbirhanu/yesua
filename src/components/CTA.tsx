import Link from "next/link";
import { Button } from "@/components/ui/button";

const CTA = () => {
  return (
    <section className="bg-[#5D2A12] py-20 px-4 text-center">
      <div className="max-w-xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white font-serif mb-4">
          Ready to turn your passion<br />into a business?
        </h2>
        <p className="text-white/70 text-sm mb-8">
          Join our community of thousands of women artisans and start sharing your talent with the world today.
        </p>
        <Link href="/register">
          <Button className="bg-white text-[#5D2A12] hover:bg-white/90 rounded-full px-8 h-11 text-sm font-semibold">
            Get Your Handmade Products
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default CTA;