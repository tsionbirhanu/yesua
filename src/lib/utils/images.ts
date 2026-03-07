const FALLBACK_PRODUCT_IMAGE =
  "https://placehold.co/800x800/f5f0eb/94a3b8?text=Product+Image";

export function resolveProductImage(url?: string | null): string {
  const candidate = (url ?? "").trim();

  if (!candidate) return FALLBACK_PRODUCT_IMAGE;

  // Old seeded paths point to non-existing local files in /public/product-images.
  if (
    candidate.startsWith("/product-images/") ||
    candidate.startsWith("product-images/")
  ) {
    return FALLBACK_PRODUCT_IMAGE;
  }

  return candidate;
}

export { FALLBACK_PRODUCT_IMAGE };
