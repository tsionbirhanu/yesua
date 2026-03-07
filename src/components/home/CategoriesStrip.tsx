"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { Plus, User } from "lucide-react";

interface CategoryItem {
  label: string;
  artisan: string;
  priceStart: string;
  image: string;
  href: string;
}

interface CategoryRow {
  title: string;
  description: string;
  main: CategoryItem;
  matrix: CategoryItem[];
}

const TEXTILE_CATEGORY: CategoryRow = {
  title: "Woven Textiles",
  description: "Hand-loomed heritage fabrics",
  main: {
    label: "Traditional Habesha Wear",
    artisan: "Abebech Tesfaye",
    priceStart: "2,500",
    image: "/images/netelaMain.jpg",
    href: "/marketplace?category=Textiles"
  },
  matrix: [
    { label: "Netela Scarves", artisan: "Mulugeta K.", priceStart: "800", image: "/images/netela.jpg", href: "/marketplace?sub=Scarves" },
    { label: "Gabi Blankets", artisan: "Tadesse W.", priceStart: "1,200", image: "/images/netela1.jpg", href: "/marketplace?sub=Gabi" },
    { label: "Cotton Threads", artisan: "Zenebech G.", priceStart: "300", image: "/images/netela2.jpg", href: "/marketplace?sub=Threads" },
    { label: "Woven Patterns", artisan: "Sara T.", priceStart: "1,500", image: "/images/netela3.jpg", href: "/marketplace?sub=Patterns" },
  ]
};

const POTTERY_CATEGORY: CategoryRow = {
  title: "Clay & Ceramics",
  description: "Earth-born vessels",
  main: {
    label: "Traditional Jebena",
    artisan: "Dawit Amare",
    priceStart: "450",
    image: "/images/potM.jpg",
    href: "/marketplace?category=Pottery"
  },
  matrix: [
    { label: "Clay Plates", artisan: "Hanna B.", priceStart: "200", image: "/images/pot1.jpg", href: "/marketplace?sub=Plates" },
    { label: "Incense Burners", artisan: "Kassa H.", priceStart: "150", image: "/images/pot2.jpg", href: "/marketplace?sub=Incense" },
    { label: "Water Pots", artisan: "Aster M.", priceStart: "600", image: "/images/pot3.jpg", href: "/marketplace?sub=WaterPots" },
    { label: "Decorative Vases", artisan: "Yonas S.", priceStart: "850", image: "/images/pot4.jpg", href: "/marketplace?sub=Vases" },
  ]
};

export default function CategoriesStrip() {
  const router = useRouter();

  const CategoryCard = ({ item, isSmall = false }: { item: CategoryItem; isSmall?: boolean }) => (
    <div 
      onClick={() => router.push(item.href)}
      className="group relative w-full h-full overflow-hidden rounded-3xl cursor-pointer bg-gray-100"
    >
      <img 
        src={item.image} 
        alt={item.label} 
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
      />
      {/* Darker gradient at bottom for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity group-hover:opacity-90" />
      
      <div className="absolute bottom-0 left-0 p-4 w-full text-white">
        <h3 className={`${isSmall ? 'text-[12px]' : 'text-xl'} font-serif drop-shadow-md leading-tight`}>
          {item.label}
        </h3>
        
        <div className={`flex flex-col mt-1 ${isSmall ? 'space-y-0.5' : 'space-y-1'}`}>
          <div className="flex items-center gap-1 opacity-90">
            <User size={isSmall ? 10 : 14} />
            <span className={`${isSmall ? 'text-[9px]' : 'text-xs'} font-light`}>
              {item.artisan}
            </span>
          </div>
          <p className={`${isSmall ? 'text-[10px]' : 'text-sm'} font-bold text-primary-400`}>
            From ETB {item.priceStart}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <section className="py-6 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-10 text-center md:text-left">
           <h2 className="text-3xl font-serif text-[#1A3C34] tracking-tight">Categories</h2>
           <p className="text-sm text-gray-500 font-normal">Authentic pieces by local masters</p>
        </div>

        <div className="space-y-16">
          {/* TEXTILES */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-px flex-1 bg-gray-100"></span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold">{TEXTILE_CATEGORY.title}</span>
              <span className="h-px flex-1 bg-gray-100"></span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[380px]">
              <CategoryCard item={TEXTILE_CATEGORY.main} />
              <div className="grid grid-cols-2 grid-rows-2 gap-3">
                {TEXTILE_CATEGORY.matrix.map((item, i) => (
                  <CategoryCard key={i} item={item} isSmall />
                ))}
              </div>
            </div>
          </div>

          {/* POTTERY */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-px flex-1 bg-gray-100"></span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold">{POTTERY_CATEGORY.title}</span>
              <span className="h-px flex-1 bg-gray-100"></span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[380px]">
              <div className="grid grid-cols-2 grid-rows-2 gap-3 order-2 md:order-1">
                {POTTERY_CATEGORY.matrix.map((item, i) => (
                  <CategoryCard key={i} item={item} isSmall />
                ))}
              </div>
              <div className="order-1 md:order-2">
                <CategoryCard item={POTTERY_CATEGORY.main} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}