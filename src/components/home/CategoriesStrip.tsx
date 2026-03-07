"use client";

import { useRouter } from "next/navigation";
import {
  Scissors,
  Layers,
  Gem,
  Shirt,
  User,
  ShoppingBag,
  Coffee,
  Package,
} from "lucide-react";

const CATEGORIES = [
  {
    icon: Layers,
    label: "Crochet",
    color: "bg-pink-50 text-pink-600 hover:bg-pink-100",
    ring: "ring-pink-200",
  },
  {
    icon: Shirt,
    label: "Gabi",
    color: "bg-amber-50 text-amber-600 hover:bg-amber-100",
    ring: "ring-amber-200",
  },
  {
    icon: Gem,
    label: "Handmade Jewelry",
    color: "bg-yellow-50 text-yellow-600 hover:bg-yellow-100",
    ring: "ring-yellow-200",
  },
  {
    icon: Scissors,
    label: "Traditional Dress - Women",
    color: "bg-rose-50 text-rose-600 hover:bg-rose-100",
    ring: "ring-rose-200",
  },
  {
    icon: User,
    label: "Traditional Dress - Men",
    color: "bg-sky-50 text-sky-600 hover:bg-sky-100",
    ring: "ring-sky-200",
  },
  {
    icon: ShoppingBag,
    label: "Handmade Bags",
    color: "bg-stone-50 text-stone-600 hover:bg-stone-100",
    ring: "ring-stone-200",
  },
  {
    icon: Coffee,
    label: "Ethiopian Coffee Sets",
    color: "bg-orange-50 text-orange-600 hover:bg-orange-100",
    ring: "ring-orange-200",
  },
  {
    icon: Package,
    label: "Woven Baskets",
    color: "bg-emerald-50 text-emerald-600 hover:bg-emerald-100",
    ring: "ring-emerald-200",
  },
];

export default function CategoriesStrip() {
  const router = useRouter();

  return (
    <section className="py-12 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-8 text-center">
          Shop by Category
        </h2>

        {/* Scrollable row */}
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide snap-x snap-mandatory">
          {CATEGORIES.map(({ icon: Icon, label, color, ring }) => (
            <button
              key={label}
              onClick={() =>
                router.push(
                  `/marketplace?category=${encodeURIComponent(label)}`,
                )
              }
              className={`flex flex-col items-center gap-2 px-5 py-4 rounded-2xl ring-1 ${ring} ${color} transition-all duration-200 hover:scale-105 hover:shadow-md shrink-0 snap-start min-w-[100px] cursor-pointer`}>
              <div className="h-10 w-10 rounded-xl flex items-center justify-center">
                <Icon size={22} strokeWidth={1.8} />
              </div>
              <span className="text-xs font-semibold whitespace-nowrap">
                {label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
