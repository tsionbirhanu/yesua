/**
 * POST /api/favorites — Add a product to the buyer's favorites.
 * GET  /api/favorites — List buyer's favorited products (paginated).
 */

import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { requireRole } from "@/lib/utils/auth";
import {
  successResponse,
  errorResponse,
  paginatedResponse,
} from "@/lib/utils/response";

// ─────────────────────────────────────────────
// POST /api/favorites
// ─────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const { user, response } = await requireRole(req, ["buyer"]);
    if (response) return response;

    const body = (await req.json()) as { product_id?: string };
    const { product_id } = body;

    if (!product_id) return errorResponse("product_id is required", 400);

    // ── Fetch product ───────────────────────────────────────
    const { data: product, error: productErr } = await supabaseAdmin
      .from("products")
      .select("id, is_active")
      .eq("id", product_id)
      .single();

    if (productErr || !product || !product.is_active) {
      return errorResponse("Product not found or unavailable", 404);
    }

    // ── Check duplicate ─────────────────────────────────────
    const { data: existing } = await supabaseAdmin
      .from("favorites")
      .select("user_id")
      .eq("user_id", user!.id)
      .eq("product_id", product_id)
      .maybeSingle();

    if (existing) {
      return errorResponse("Product already in favorites", 409);
    }

    // ── Insert ──────────────────────────────────────────────
    const { error: insertErr } = await supabaseAdmin
      .from("favorites")
      .insert({ user_id: user!.id, product_id });

    if (insertErr) return errorResponse("Failed to add to favorites", 500);

    return successResponse({ message: "Added to favorites", product_id }, 201);
  } catch (err) {
    console.error("POST /api/favorites error:", err);
    return errorResponse("Internal server error", 500);
  }
}

// ─────────────────────────────────────────────
// GET /api/favorites  — buyer required
// ─────────────────────────────────────────────
export async function GET(req: NextRequest) {
  try {
    const { user, response } = await requireRole(req, ["buyer"]);
    if (response) return response;

    const { searchParams } = new URL(req.url);
    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
    const limit = Math.min(
      50,
      Math.max(1, parseInt(searchParams.get("limit") ?? "20", 10)),
    );
    const offset = (page - 1) * limit;

    const { data, error, count } = await supabaseAdmin
      .from("favorites")
      .select(
        `created_at,
         product:products(
           id, name, price, images, category, is_featured,
           average_rating, review_count, quantity, views_count
         )`,
        { count: "exact" },
      )
      .eq("user_id", user!.id)
      .eq("product.is_active", true)
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) return errorResponse("Failed to fetch favorites", 500);

    // Flatten to return the product objects directly
    const products = (data ?? []).map((row) => row.product).filter(Boolean);

    return paginatedResponse(products, count ?? 0, page, limit);
  } catch (err) {
    console.error("GET /api/favorites error:", err);
    return errorResponse("Internal server error", 500);
  }
}
