/**
 * DELETE /api/favorites/[productId] — Remove a product from favorites.
 * GET    /api/favorites/[productId] — Check if a product is favorited.
 */

import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { requireRole } from "@/lib/utils/auth";
import { successResponse, errorResponse } from "@/lib/utils/response";

// ─────────────────────────────────────────────
// DELETE /api/favorites/[productId]
// ─────────────────────────────────────────────
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ productId: string }> },
) {
  try {
    const { productId } = await params;
    const { user, response } = await requireRole(req, ["buyer"]);
    if (response) return response;

    const { data: existing, error: findErr } = await supabaseAdmin
      .from("favorites")
      .select("user_id")
      .eq("user_id", user!.id)
      .eq("product_id", productId)
      .maybeSingle();

    if (findErr || !existing) {
      return errorResponse("Product not in favorites", 404);
    }

    const { error: deleteErr } = await supabaseAdmin
      .from("favorites")
      .delete()
      .eq("user_id", user!.id)
      .eq("product_id", productId);

    if (deleteErr) return errorResponse("Failed to remove from favorites", 500);

    return successResponse({ message: "Removed from favorites" });
  } catch (err) {
    console.error("DELETE /api/favorites/[productId] error:", err);
    return errorResponse("Internal server error", 500);
  }
}

// ─────────────────────────────────────────────
// GET /api/favorites/[productId]
// ─────────────────────────────────────────────
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ productId: string }> },
) {
  try {
    const { productId } = await params;
    const { user, response } = await requireRole(req, ["buyer"]);
    if (response) return response;

    const { data } = await supabaseAdmin
      .from("favorites")
      .select("user_id")
      .eq("user_id", user!.id)
      .eq("product_id", productId)
      .maybeSingle();

    return successResponse({ is_favorited: data !== null });
  } catch (err) {
    console.error("GET /api/favorites/[productId] error:", err);
    return errorResponse("Internal server error", 500);
  }
}
