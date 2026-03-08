const LOCAL_FALLBACK_IMAGE = "/images/img1.png";
const FALLBACK_PRODUCT_IMAGE = LOCAL_FALLBACK_IMAGE;

function toPublicStorageUrl(bucket: string, path: string): string | null {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  if (!base) return null;

  const normalizedBase = base.replace(/\/+$/, "");
  const normalizedPath = path.replace(/^\/+/, "");
  return `${normalizedBase}/storage/v1/object/public/${bucket}/${normalizedPath}`;
}

export function resolveProductImage(url?: string | null): string {
  const candidate = (url ?? "").trim();

  if (!candidate) return LOCAL_FALLBACK_IMAGE;

  if (/^https?:\/\//i.test(candidate)) {
    return candidate;
  }

  if (candidate.startsWith("/images/") || candidate.startsWith("images/")) {
    return candidate.startsWith("/") ? candidate : `/${candidate}`;
  }

  // Legacy values may be persisted as storage-relative paths.
  if (
    candidate.startsWith("/product-images/") ||
    candidate.startsWith("product-images/")
  ) {
    const path = candidate.replace(/^\/?product-images\//, "");
    return (
      toPublicStorageUrl("product-images", path) ??
      toPublicStorageUrl("profile-pictures", path) ??
      LOCAL_FALLBACK_IMAGE
    );
  }

  if (
    candidate.startsWith("/profile-pictures/") ||
    candidate.startsWith("profile-pictures/")
  ) {
    const path = candidate.replace(/^\/?profile-pictures\//, "");
    return toPublicStorageUrl("profile-pictures", path) ?? LOCAL_FALLBACK_IMAGE;
  }

  // Handles raw relative upload paths like "user-id/profile-123.jpg".
  if (candidate.includes("/")) {
    return (
      toPublicStorageUrl("profile-pictures", candidate) ?? LOCAL_FALLBACK_IMAGE
    );
  }

  return LOCAL_FALLBACK_IMAGE;
}

export function handleImageFallback(event: {
  currentTarget: HTMLImageElement;
}): void {
  const img = event.currentTarget;
  if (!img || img.src.endsWith(LOCAL_FALLBACK_IMAGE)) return;
  img.src = LOCAL_FALLBACK_IMAGE;
}

export { FALLBACK_PRODUCT_IMAGE };
