import React from "react";
import { 
  LayoutGrid, List, ChevronLeft, ChevronRight, 
  Wind, Strikethrough, Watch, Home, Coffee 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "./ProductCard"; // Import the new component

const PRODUCTS = [
  { id: 1, name: "Classic Cotton Cardigan", price: 85.00, tag: "Best Seller", reviews: 128, seller: "Sarah's Stitches", img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=500" },
  { id: 2, name: "Terra Ceramic Mug", price: 32.00, reviews: 45, seller: "Mud & Magic", img: "https://images.unsplash.com/photo-1514228742587-6b1558fbed20?q=80&w=500" },
  { id: 3, name: "Boho Wall Tapestry", price: 120.00, tag: "New Arrival", reviews: 12, seller: "Weave & Willow", img: "https://images.unsplash.com/photo-1522758564277-5056968032c5?q=80&w=500" },
  { id: 4, name: "Minimalist Leather Wallet", price: 55.00, reviews: 89, seller: "Oak & Hide", img: "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=500" },
  { id: 5, name: "Woodsmoke Soy Candle", price: 24.00, reviews: 210, seller: "Ember & Ash", img: "https://images.unsplash.com/photo-1603006375271-7f3b90560b35?q=80&w=500" },
  { id: 6, name: "Artisan Truffle Box", price: 48.00, reviews: 56, seller: "Velvet Cocoa", img: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?q=80&w=500" },
];

export default function HandmadeMarketplace() {
  return (
    <div className="flex min-h-screen w-full bg-[#FFF4E6] p-6 md:p-10 font-sans text-[#5f230c]">
      {/* --- SIDEBAR --- */}
      <aside className="w-64 hidden lg:flex flex-col flex-shrink-0 gap-10 pr-8">
        <div className="space-y-4">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#5f230c]/50">Categories</h3>
          <nav className="flex flex-col space-y-1">
            {[
              { name: "Crochet", icon: Wind, w: "15px", h: "16.67px" },
              { name: "Knitting", icon: Strikethrough, w: "11.67px", h: "16.67px" },
              { name: "Accessories", icon: Watch, w: "18.33px", h: "15px" },
              { name: "Home Decor", icon: Home, w: "18.33px", h: "11.67px" },
              { name: "Food", icon: Coffee, w: "15px", h: "15px" }
            ].map((cat, i) => (
              <Button 
                key={cat.name} 
                variant="ghost" 
                className={`justify-start h-10 text-[14px] font-medium rounded-lg group ${
                  i === 0 ? "bg-[#fbbf24]/20 text-[#5f230c]" : "text-[#5f230c]/70 hover:bg-[#fbbf24]/10"
                }`}
              >
                <div className="mr-3 flex flex-col items-center justify-center w-[15px] h-[15px]">
                   <cat.icon 
                     style={{ width: cat.w, height: cat.h, color: "#0F172A" }} 
                     className="stroke-[2.5px]"
                   />
                </div>
                {cat.name}
              </Button>
            ))}
          </nav>
        </div>

        <div className="space-y-6">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#5f230c]/50">Price Range</h3>
          <div className="px-2">
            <Slider defaultValue={[20, 150]} max={200} step={1} className="mb-4" />
            <div className="flex justify-between items-center text-[11px] font-bold">
              <span className="bg-white px-3 py-1.5 rounded shadow-sm border border-[#5f230c]/5">$20</span>
              <span className="bg-white px-3 py-1.5 rounded shadow-sm border border-[#5f230c]/5">$150</span>
            </div>
          </div>
        </div>
      </aside>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-1 lg:pl-6">
        <div className="flex justify-between items-center mb-8">
          <p className="text-sm text-[#5f230c]/60">
            Showing 24 handmade products in <span className="font-bold text-[#5f230c]">Crochet</span>
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" className="h-8 w-8 bg-white border-[#5f230c]/10"><LayoutGrid size={14} /></Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-[#5f230c]/30"><List size={14} /></Button>
          </div>
        </div>

        {/* --- Using the ProductCard component here --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="flex justify-center items-center gap-2 mt-16 mb-8">
           <Button variant="ghost" size="icon" className="rounded-full h-9 w-9 border border-[#5f230c]/10"><ChevronLeft size={16} /></Button>
           <Button className="bg-[#5f230c] text-white rounded-lg h-9 w-9 p-0 font-bold">1</Button>
           <Button variant="ghost" className="rounded-lg h-9 w-9 p-0 font-bold text-[#5f230c]/30">2</Button>
           <Button variant="ghost" size="icon" className="rounded-full h-9 w-9 border border-[#5f230c]/10"><ChevronRight size={16} /></Button>
        </div>
      </main> 
    </div>
  );
}