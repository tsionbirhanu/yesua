import Navbar from "@/components/home/Navbar";
import HeroSection from "@/components/home/HeroSection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import CategoriesStrip from "@/components/home/CategoriesStrip";
import LatestProducts from "@/components/home/LatestProducts";
import HowItWorks from "@/components/home/HowItWorks";
import SellerCTABanner from "@/components/home/SellerCTABanner";
import HomeFooter from "@/components/home/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Push content below fixed navbar */}
      <div className="pt-16">
        <HeroSection />
        <FeaturedProducts />
        <CategoriesStrip />
        <LatestProducts />
        <HowItWorks />
        <SellerCTABanner />
        <HomeFooter />
      </div>
    </main>
  );
}
