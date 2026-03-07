import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { requireRole } from "@/lib/utils/auth";
import { errorResponse, paginatedResponse } from "@/lib/utils/response";
import { resolveProductImage } from "@/lib/utils/images";

// ─────────────────────────────────────────────
// GET /api/admin/products  — admin only, all products
// ─────────────────────────────────────────────
export async function GET(req: NextRequest) {
  try {
    const { user, response } = await requireRole(req, ["admin"]);
    if (response) return response;
    if (!user) return errorResponse("Unauthorized", 401);

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") ?? "";
    const status = searchParams.get("status") ?? "all"; // all | active | inactive
    const featured = searchParams.get("featured");
    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
    const limit = Math.min(
      50,
      Math.max(1, parseInt(searchParams.get("limit") ?? "20", 10)),
    );
    const offset = (page - 1) * limit;

    let query = supabaseAdmin
      .from("products")
      .select(
        "id, name, price, category, images, is_featured, is_active, views_count, seller_id, created_at, sellers(users(full_name))",
        { count: "exact" },
      )
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (status === "active") query = query.eq("is_active", true);
    if (status === "inactive") query = query.eq("is_active", false);
    if (featured === "true") query = query.eq("is_featured", true);
    if (search) query = query.ilike("name", `%${search}%`);

    const { data, error, count } = await query;
    if (error) return errorResponse("Failed to fetch products", 500);

    // Flatten seller name for convenience
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const products = (data ?? []).map((p: any) => ({
      id: p.id,
      name: p.name,
      price: p.price,
      category: p.category,
      image: resolveProductImage(p.images?.[0]),
      is_featured: p.is_featured,
      is_active: p.is_active,
      status: p.is_active ? "active" : "inactive",
      views: p.views_count ?? 0,
      seller: p.sellers?.users?.full_name ?? "Unknown",
    }));

    return paginatedResponse(products, count ?? 0, page, limit);
  } catch (err) {
    console.error("GET /api/admin/products error:", err);
    return errorResponse("Internal server error", 500);
  }
}
