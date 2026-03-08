"use client";

import React from "react";
import Link from "next/link";
import { Eye, Star, StarHalf } from "lucide-react";
import type { HomeProduct } from "@/types";
import { handleImageFallback, resolveProductImage } from "@/lib/utils/images";

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => {
        if (rating >= i)
          return (
            <Star key={i} size={12} className="fill-amber-400 text-amber-400" />
          );
        if (rating >= i - 0.5)
          return (
            <StarHalf
              key={i}
              size={12}
              className="fill-amber-400 text-amber-400"
            />
          );
        return (
          <Star key={i} size={12} className="text-gray-200 fill-gray-200" />
        );
      })}
    </span>
  );
}

export default function ProductCard({ product }: { product: HomeProduct }) {
  const imageUrl = resolveProductImage(product.images?.[0]);

  return (
    <Link href={`/marketplace/${product.id}`} className="block group">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm ring-1 ring-gray-100 hover:-translate-y-1 hover:shadow-xl transition-all duration-200 h-full flex flex-col">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-50 shrink-0">
          <img
            src={imageUrl}
            alt={product.name}
            onError={handleImageFallback}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.is_featured && (
            <span className="absolute top-2 left-2 bg-amber-400 text-[#5f230c] text-[10px] font-bold px-2 py-0.5 rounded-full shadow">
              Featured
            </span>
          )}
          {product.quantity === 0 && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="bg-white text-red-500 text-xs font-bold px-3 py-1 rounded-full">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
          <span className="text-[10px] font-semibold text-[#5f230c] bg-amber-50 px-2 py-0.5 rounded-full w-fit">
            {product.category}
          </span>
          <h3 className="mt-2 text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-[#5f230c] transition-colors flex-1">
            {product.name}
          </h3>

          <div className="mt-2 flex items-center gap-1.5">
            <StarRating rating={product.average_rating} />
            <span className="text-xs text-gray-400">
              ({product.review_count})
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <p className="text-base font-bold text-[#5f230c]">
              ETB {product.price.toLocaleString()}
            </p>
            <div className="flex items-center gap-1 text-gray-400">
              <Eye size={12} />
              <span className="text-xs">{product.views_count ?? 0}</span>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <span
              className={`text-xs font-medium ${
                product.quantity > 0 ? "text-green-600" : "text-red-500"
              }`}>
              {product.quantity > 0 ? "In Stock" : "Out of Stock"}
            </span>
            <span className="text-xs bg-[#5f230c] text-white px-3 py-1.5 rounded-lg group-hover:bg-[#7a2e0f] group-hover:scale-[1.02] transition-all cursor-pointer">
              View Details
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
