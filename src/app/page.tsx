import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/Howitworks";
import FeaturedProducts from "@/components/Featuredproducts";
import NoSmartphone from "@/components/Nosmartphone";
import DeliveryPartner from "@/components/Deliverypartner";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Navbar floats over Hero */}
      <div className="relative">
        <Navbar />
        <Hero />
      </div>

      <HowItWorks />
      <FeaturedProducts />
      <NoSmartphone />
      <DeliveryPartner />
      <CTA />
      <Footer />
    </main>
  );
}
