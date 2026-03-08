"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { HomePaginatedResponse, HomeProduct } from "@/types";
import { handleImageFallback, resolveProductImage } from "@/lib/utils/images";

type CategoryBlock = {
  title: string;
  label: string;
  products: HomeProduct[];
};

const MEN_SECTION_IMAGES = [
  `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/product-images/men1.jpg`,
  `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/product-images/men2.jpg`,
  `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/product-images/men3.jpg`,
];

const CATEGORIES = {
  womenDress: "Traditional Dress - Women",
  menDress: "Traditional Dress - Men",
  crochet: "Crochet",
  gabi: "Gabi",
  jewelry: "Handmade Jewelry",
} as const;

function byCategory(products: HomeProduct[], category: string): HomeProduct[] {
  return products.filter((p) => p.category === category);
}

function ProductMiniCard({
  product,
  imageOverride,
}: {
  product: HomeProduct;
  imageOverride?: string;
}) {
  const oldPrice = Math.round(product.price * 1.25);
  const imageSrc = imageOverride || resolveProductImage(product.images?.[0]);

  return (
    <Link
      href={`/marketplace/${product.id}`}
      className="group rounded-3xl bg-[#f8f8f8] border border-stone-200 shadow-sm overflow-hidden hover:shadow-md transition-all">
      <div className="h-64 bg-stone-100 p-6 flex items-center justify-center overflow-hidden">
        <img
          src={imageSrc}
          alt={product.name}
          onError={handleImageFallback}
          className="h-full w-auto object-cover group-hover:scale-[1.03] transition-transform duration-300"
        />
      </div>

      <div className="px-6 py-5 text-center">
        <h4 className="text-xl md:text-2xl font-bold text-[#0f1b34] truncate">
          {product.name}
        </h4>
        <p className="text-sm md:text-base text-[#5a6f89] mt-1 font-normal">
          Artisan Weaver
        </p>

        <div className="mt-3 flex items-center justify-center gap-3 text-base md:text-lg">
          <span className="line-through text-[#6f7d90]">Birr{oldPrice}</span>
          <span className="font-extrabold text-[#7a0019]">
            Birr{product.price}
          </span>
        </div>
      </div>
    </Link>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-[#0f1b34]">
          {title}
        </h3>
        <div className="flex items-center gap-3 text-[#23344d]">
          <button className="p-1.5" aria-label="Previous">
            <ChevronLeft size={32} strokeWidth={1.8} />
          </button>
          <button className="p-1.5" aria-label="Next">
            <ChevronRight size={32} strokeWidth={1.8} />
          </button>
        </div>
      </div>
      <div className="h-[3px] bg-[#97a3b8] mt-3" />
    </div>
  );
}

export default function CategoriesStrip() {
  const [products, setProducts] = useState<HomeProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products?page=1&limit=120")
      .then((r) => r.json())
      .then((d: HomePaginatedResponse) => {
        if (!d.success || !Array.isArray(d.data)) {
          setProducts([]);
          return;
        }
        setProducts(d.data);
      })
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const blocks = useMemo(() => {
    const sorted = [...products].sort((a, b) => b.price - a.price);

    const womenOnly = byCategory(sorted, CATEGORIES.womenDress);
    const menOnly = sorted.filter(
      (p) =>
        p.category === CATEGORIES.menDress ||
        `${p.category} ${p.name}`.toLowerCase().includes("men"),
    );
    const crochetOnly = byCategory(sorted, CATEGORIES.crochet);
    const gabiOnly = byCategory(sorted, CATEGORIES.gabi);
    const jewelryOnly = byCategory(sorted, CATEGORIES.jewelry);
    const women = (womenOnly.length ? womenOnly : sorted).slice(0, 6);
    const men = (menOnly.length ? menOnly : sorted).slice(0, 6);
    const crochet = (crochetOnly.length ? crochetOnly : sorted).slice(0, 1);
    const jewelry = (jewelryOnly.length ? jewelryOnly : sorted).slice(0, 3);
    const gabi = (gabiOnly.length ? gabiOnly : sorted).slice(0, 1);

    const womenBlock: CategoryBlock = {
      title: "BESTSELLER DRESSES",
      label: "For Women",
      products: women,
    };

    const menBlock: CategoryBlock = {
      title: "BESTSELLER MEN CLOTH",
      label: "For Men",
      products: men,
    };

    return { womenBlock, menBlock, crochet, jewelry, gabi };
  }, [products]);

  if (loading) {
    return (
      <section className="bg-white py-16">
        <div className="max-w-[1800px] mx-auto px-5 md:px-8">
          <div className="h-72 rounded-3xl bg-stone-200 animate-pulse" />
        </div>
      </section>
    );
  }

  const womenHero = blocks.womenBlock.products[0];
  const womenGrid = blocks.womenBlock.products.slice(0, 6);

  const menGrid = blocks.menBlock.products.slice(0, 6);

  const crochetProduct = blocks.crochet[0];
  const jewelryGrid = blocks.jewelry;
  const gabiProduct = blocks.gabi[0];

  if (
    !womenHero ||
    !crochetProduct ||
    jewelryGrid.length === 0 ||
    !gabiProduct
  ) {
    return null;
  }

  return (
    <section className="bg-white py-14 md:py-16">
      <div className="max-w-[1880px] mx-auto px-5 md:px-8 space-y-16 md:space-y-20">
        <div className="grid grid-cols-1 xl:grid-cols-[520px_minmax(0,1fr)] gap-8">
          <Link
            href={`/marketplace/${womenHero.id}`}
            className="relative block rounded-[10px] overflow-hidden bg-stone-100 min-h-[820px]">
            <img
              src={resolveProductImage(womenHero.images?.[0])}
              alt={womenHero.name}
              onError={handleImageFallback}
              className="w-full h-full object-cover"
            />
            <div className="absolute left-6 top-5 text-black">
              <p className="text-xl md:text-2xl font-semibold leading-none">
                {blocks.womenBlock.label}
              </p>
              <p className="text-base md:text-lg mt-2 font-normal text-black/85">
                {womenGrid.length} items
              </p>
            </div>
          </Link>

          <div>
            <SectionHeader title={blocks.womenBlock.title} />

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5">
              {womenGrid.map((p) => (
                <ProductMiniCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[1.05fr_1fr] gap-8 items-stretch">
          <Link
            href={`/marketplace/${crochetProduct.id}`}
            className="rounded-2xl overflow-hidden bg-stone-100 min-h-[640px]">
            <img
              src={resolveProductImage(crochetProduct.images?.[0])}
              alt={crochetProduct.name}
              onError={handleImageFallback}
              className="w-full h-full object-cover"
            />
          </Link>

          <div className="flex flex-col">
            <h3 className="text-3xl md:text-4xl font-semibold text-[#0f1b34] tracking-tight">
              Crochet Collection
            </h3>
            <p className="text-[#38506c] text-sm md:text-base mt-5 leading-relaxed font-normal">
              Handmade with traditional patterns.
              <br />
              Soft texture, rich artisan detail.
              <br />
              Each stitch tells a local story.
            </p>

            <Link
              href={`/marketplace/${crochetProduct.id}`}
              className="mt-8 rounded-2xl bg-[#e9ebef] p-8 border border-stone-200">
              <div className="h-[360px] rounded-2xl overflow-hidden bg-stone-200">
                <img
                  src={resolveProductImage(crochetProduct.images?.[0])}
                  alt={crochetProduct.name}
                  onError={handleImageFallback}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center mt-5">
                <p className="text-[#38506c] text-base md:text-lg font-medium">
                  Crochet
                </p>
                <p className="mt-1 text-xl md:text-2xl font-bold text-[#0f1b34]">
                  {crochetProduct.name}
                </p>
                <p className="mt-2 text-lg md:text-2xl font-bold text-teal-600">
                  Birr {crochetProduct.price}
                </p>
              </div>
            </Link>
          </div>
        </div>

        <div>
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 md:gap-10 text-center mb-12">
              {[
                [
                  "1.",
                  "Authentic",
                  "Real cultural designs made by local artisans.",
                ],
                ["2.", "Handmade", "Crafted with care - not mass-produced."],
                [
                  "3.",
                  "Sustainable",
                  "Support local weavers and eco-friendly fashion.",
                ],
                [
                  "4.",
                  "Unique",
                  "Every piece is one-of-a-kind and full of heritage.",
                ],
              ].map(([num, title, text]) => (
                <div key={title}>
                  <p className="text-[#bc0000] text-4xl font-semibold leading-none">
                    {num}
                  </p>
                  <h4 className="text-[#0f1b34] text-xl md:text-2xl font-semibold mt-4">
                    {title}
                  </h4>
                  <p className="text-[#324d69] text-sm md:text-base mt-3 leading-relaxed font-normal">
                    {text}
                  </p>
                </div>
              ))}
            </div>

            <SectionHeader title={blocks.menBlock.title} />
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5">
              {menGrid.map((p, i) => (
                <ProductMiniCard
                  key={p.id}
                  product={p}
                  imageOverride={
                    MEN_SECTION_IMAGES[i % MEN_SECTION_IMAGES.length]
                  }
                />
              ))}
            </div>
          </div>
        </div>

        <div>
          <div>
            <SectionHeader title="JEWELRY SETS" />
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5">
              {jewelryGrid.map((p) => (
                <ProductMiniCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[680px_minmax(0,1fr)] gap-8 items-stretch">
          <div className="flex flex-col justify-center">
            <h3 className="text-4xl md:text-6xl font-black text-[#0f1b34] tracking-tight uppercase">
              GET YOUR GABI!
            </h3>
            <p className="text-[#38506c] text-sm md:text-base mt-6 leading-relaxed font-normal">
              Wrap yourself in comfort and culture.
              <br />
              It&apos;s style with a story.
            </p>

            <Link
              href={`/marketplace/${gabiProduct.id}`}
              className="mt-8 rounded-2xl border border-stone-200 bg-[#ececee] p-5 w-full max-w-[560px]">
              <div className="h-[360px] rounded-xl overflow-hidden bg-stone-100">
                <img
                  src={resolveProductImage(gabiProduct.images?.[0])}
                  alt={gabiProduct.name}
                  onError={handleImageFallback}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="text-center mt-5">
                <p className="text-xl font-semibold text-[#0f1b34]">Saba</p>
                <p className="text-[#4b617a] text-sm md:text-base mt-1 font-normal">
                  15 Sales
                </p>
              </div>
            </Link>
          </div>

          <Link
            href={`/marketplace/${gabiProduct.id}`}
            className="rounded-2xl overflow-hidden bg-stone-100 min-h-[640px]">
            <img
              src={resolveProductImage(gabiProduct.images?.[0])}
              alt={gabiProduct.name}
              onError={handleImageFallback}
              className="w-full h-full object-cover"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
