import React from "react";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Define what data a product needs
interface ProductProps {
  product: {
    id: number;
    name: string;
    price: number;
    tag?: string;
    reviews: number;
    seller: string;
    img: string;
  };
}

export const ProductCard = ({ product }: ProductProps) => {
  return (
    <Card className="group border-none shadow-sm bg-white rounded-[24px] p-0. flex flex-col transition-all">
      {/* Image Area */}
      <div className="relative aspect-square  overflow-hidden bg-[#F5F5F5]">
        <img src={product.img} alt={product.name} className="object-cover w-full h-full" />
        {product.tag && (
          <Badge className="absolute bottom-3 left-3 bg-[#E07A5F] text-white border-none text-[9px] font-bold px-2 py-0.5 rounded-sm">
            {product.tag.toUpperCase()}
          </Badge>
        )}
        <Button variant="ghost" size="icon" className="absolute top-3 right-3 bg-white/90 rounded-full h-8 w-8 shadow-sm">
          <Heart size={16} className="text-[#5f230c]" />
        </Button>
      </div>

      {/* Info Area */}
      <CardContent className="px-1 pt-4 pb-2">
        <div className="flex justify-between items-center mb-1">
          <h4 className="font-bold text-[15px] text-[#5f230c] truncate pr-2">{product.name}</h4>
          <span className="font-bold text-[15px] text-[#5f230c]">${product.price.toFixed(2)}</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={12} fill={i < 4 ? "#fbbf24" : "none"} stroke="#fbbf24" strokeWidth={2.5} />
            ))}
          </div>
          <span className="text-[11px] text-[#5f230c]/40 font-bold">({product.reviews})</span>
        </div>
      </CardContent>

      {/* Footer Area */}
      <CardFooter className="px-1 py-2 flex justify-between items-center mt-auto">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-full bg-[#fbbf24]/20 overflow-hidden ring-1 ring-[#5f230c]/5">
            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${product.seller}`} alt="avatar" />
          </div>
          <span className="text-[11px] font-bold text-[#5f230c]/50">by {product.seller}</span>
        </div>
        <Button size="sm" className="h-8 px-4 text-[11px] font-bold gap-1.5 bg-[#FDF1E7] hover:bg-[#FBE4D4] text-[#5f230c] border-none rounded-lg shadow-none">
          <ShoppingCart size={13} strokeWidth={2.5} /> Add
        </Button>
      </CardFooter>
    </Card>
  );
};