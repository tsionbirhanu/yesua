"use client";

import Link from "next/link";

const products = [
  {
    category: "Crochet Bag",
    name: "Summer Flora Tote",
    seller: "Martha T.",
    price: "$45.00",
    image: "/images/img1.png",
    bg: "bg-amber-50",
  },
  {
    category: "Knitted Sweaters",
    name: "Highlands Wool Jumper",
    seller: "Selam W.",
    price: "$89.00",
    image: "/images/img1.png",
    bg: "bg-stone-100",
  },
  {
    category: "Jewelry",
    name: "Traditional Bead Set",
    seller: "Eden K.",
    price: "$32.00",
    image: "/images/img1.png",
    bg: "bg-slate-100",
  },
  {
    category: "Woven Baskets",
    name: "Geometric Storage Basket",
    seller: "Tigist M.",
    price: "$58.00",
    image: "/images/img1.png",
    bg: "bg-amber-100",
  },
];

const FeaturedProducts = () => {
  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-[#1A3C34] font-serif">
              Featured Products
            </h2>
            <p className="text-gray-400 text-sm mt-1">
              Curated pieces from our most talented artisans.
            </p>
          </div>
          <Link
            href="/products"
            className="text-sm text-[#8B4513] font-medium hover:underline flex items-center gap-1">
            View All Products →
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.map((p) => (
            <div key={p.name} className="group cursor-pointer">
              <div
                className={`rounded-xl overflow-hidden ${p.bg} aspect-square flex items-center justify-center mb-3`}>
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-medium mb-0.5">
                {p.category}
              </p>
              <h3 className="text-sm font-semibold text-[#1A3C34] leading-tight mb-1">
                {p.name}
              </h3>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400">By {p.seller}</span>
                <span className="text-sm font-bold text-[#5D2A12]">
                  {p.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
