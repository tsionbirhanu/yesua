import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Star, Mail, MapPin, Award, 
  ArrowRight, CheckCircle2, Plus, ShoppingBag 
} from "lucide-react";

export default function ArtistProfile() {
  return (
    /* Background updated to #FFF4E6 */
    <div className="min-h-screen bg-[#FFF4E6] p-8 text-[#2D2D2D]">
      {/* Header Section */}
      <header className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8 items-start mb-12">
        <div className="relative group cursor-pointer">
          <div className="w-32 h-32 rounded-xl border-2 border-white shadow-sm overflow-hidden bg-gray-200">
            <img 
              src="/path-to-elena.jpg" 
              alt="Elena Masterson" 
              className="w-full h-full object-cover"
            />
            {/* Upload Plus Icon Overlay */}
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Plus className="text-white w-8 h-8" />
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4">
          <div>
            <h1 className="text-4xl font-serif font-bold text-[#5D2E17]">Elena Masterson</h1>
            <div className="flex items-center text-[#5D2E17]/70 mt-1">
              <MapPin className="w-4 h-4 mr-1" />
              <span className="text-sm font-medium uppercase tracking-tight">Santa Fe, New Mexico</span>
            </div>
          </div>
          <p className="max-w-2xl leading-relaxed italic opacity-80 text-sm">
            "Crafting timeless hand-woven textiles using traditional techniques passed down 
            through generations. Each piece tells a story of patience, heritage, and the 
            natural landscape of the Southwest."
          </p>
          <Button className="bg-[#5D2E17] hover:bg-[#4A2512] text-white rounded-md h-10 px-6">
            <Mail className="w-4 h-4 mr-2" /> Message Maker
          </Button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {[
          { label: "TOTAL SALES", value: "1,240+", icon: ShoppingBag },
          { label: "AVG. RATING", value: "4.9", sub: "320 REVIEWS", icon: Star },
          { label: "EXPERIENCE", value: "20 Years", icon: Award },
        ].map((stat, i) => (
          <Card key={i} className="border-none shadow-sm bg-white flex flex-col items-center justify-center py-8">
            <p className="text-[10px] tracking-widest font-bold opacity-40 mb-2 uppercase">{stat.label}</p>
            <div className="flex items-center gap-1">
               <p className="text-2xl font-bold text-[#5D2E17]">{stat.value}</p>
               {stat.label === "AVG. RATING" && <Star className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />}
            </div>
            {stat.sub && <p className="text-[10px] font-bold opacity-40 uppercase">{stat.sub}</p>}
            <stat.icon className="w-5 h-5 mt-4 text-[#D4AF37] opacity-60" strokeWidth={1.5} />
          </Card>
        ))}
      </div>

      {/* My Works Section */}
      <section className="max-w-6xl mx-auto mb-20">
        <h2 className="text-2xl font-serif font-bold text-[#5D2E17] mb-8">My Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Desert Sunset Wall Hanging", price: "$145.00", img: "/wall.jpg" },
            { name: "Authentic Navajo Wool Rug", price: "$850.00", img: "/rug.jpg" },
            { name: "Silver & Turquoise Loom Earrings", price: "$65.00", img: "/earrings.jpg" },
          ].map((work, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="aspect-[4/5] bg-white rounded-xl overflow-hidden mb-4 shadow-sm border border-black/5">
                <img src={work.img} alt={work.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="font-bold text-[#5D2E17] text-sm">{work.name}</h3>
              <p className="text-sm font-bold opacity-70">{work.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Custom Orders Banner */}
      <section className="max-w-6xl mx-auto mb-20">
        <div className="bg-[#EADDC9] rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">
          <div className="flex-1 z-10">
            <Badge className="bg-[#5D2E17] text-white hover:bg-[#5D2E17] mb-4 rounded-md">AVAILABLE NOW</Badge>
            <h2 className="text-3xl font-serif font-bold text-[#5D2E17] mb-4">Services & Custom Orders</h2>
            <p className="mb-6 opacity-80 text-sm max-w-md">
              Looking for a specific color palette or a custom size for your home? 
              I specialize in bespoke embroidery and woven tapestries tailored to your space.
            </p>
            <ul className="space-y-3 mb-8">
              {['Custom embroidery portraits (5-7 weeks)', 'Personalized wall tapestries', 'Bulk wedding favors and textiles'].map((item, i) => (
                <li key={i} className="flex items-center text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4 mr-2 text-[#5D2E17]/60" /> {item}
                </li>
              ))}
            </ul>
            <Button className="bg-[#5D2E17] hover:bg-[#4A2512] px-8 rounded-md">Request Custom Quote</Button>
          </div>
          <div className="w-full md:w-1/3 aspect-square rounded-xl overflow-hidden shadow-2xl">
             <img src="/wood-work.jpg" className="w-full h-full object-cover" alt="Custom sample" />
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="max-w-6xl mx-auto pb-20">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-2xl font-serif font-bold text-[#5D2E17]">Customer Reviews</h2>
          <Button variant="link" className="text-[#5D2E17] font-bold text-xs p-0 flex items-center">
            See All 320 Reviews <ArrowRight className="w-3 h-3 ml-1" />
          </Button>
        </div>
        <div className="space-y-4">
          {[
            { user: "Sarah Miller", date: "Oct 12, 2023", text: "The quality of the weaving is absolutely incredible..." },
            { user: "James Harrison", date: "Sept 26, 2023", text: "Beautiful earrings! I bought them as a gift for my sister..." }
          ].map((review, i) => (
            <Card key={i} className="border-none shadow-none bg-white p-6 flex flex-col md:flex-row gap-6">
              {/* Review Thumbnail - Rectangle Curve */}
              <div className="w-20 h-20 rounded-xl bg-[#EADDC9] flex-shrink-0 overflow-hidden">
                <img src={`/review-thumb-${i}.jpg`} className="w-full h-full object-cover" alt="Product review" />
              </div>
              
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-[#D4AF37] text-[#D4AF37]" />)}
                  </div>
                  <span className="text-[10px] font-bold opacity-30 uppercase">{review.date}</span>
                </div>
                <p className="text-sm italic mb-4 opacity-80 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center gap-2">
                  <Avatar className="w-6 h-6"><AvatarFallback className="text-[10px] bg-[#EADDC9]">{review.user[0]}</AvatarFallback></Avatar>
                  <span className="text-xs font-bold uppercase tracking-tight">{review.user}</span>
                  <Badge variant="outline" className="text-[8px] h-4 border-[#5D2E17]/20 text-[#5D2E17]/50 rounded-sm">VERIFIED PURCHASE</Badge>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}