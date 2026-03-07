/**
 * DELETE /api/reviews/[id]
 * Buyer deletes their own review; admin can delete any review.
 */

import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getAuthenticatedUser } from "@/lib/utils/auth";
import { successResponse, errorResponse } from "@/lib/utils/response";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const { user, error: authError } = await getAuthenticatedUser(req);
    if (authError || !user) return errorResponse("Unauthorized", 401);

    const { data: userData } = await supabaseAdmin
      .from("users")
      .select("role, is_active")
      .eq("id", user.id)
      .single();

    if (!userData || !userData.is_active)
      return errorResponse("Forbidden", 403);

    // ── Fetch the review ────────────────────────────────────
    const { data: review, error: reviewErr } = await supabaseAdmin
      .from("product_reviews")
      .select("id, buyer_id")
      .eq("id", id)
      .single();

    if (reviewErr || !review) return errorResponse("Review not found", 404);

    // ── Ownership check ─────────────────────────────────────
    if (userData.role !== "admin" && review.buyer_id !== user.id) {
      return errorResponse("Forbidden", 403);
    }

    // ── Delete (DB trigger recalculates product rating) ─────
    const { error: deleteErr } = await supabaseAdmin
      .from("product_reviews")
      .delete()
      .eq("id", id);

    if (deleteErr) return errorResponse("Failed to delete review", 500);

    return successResponse({ message: "Review deleted" });
  } catch (err) {
    console.error("DELETE /api/reviews/[id] error:", err);
    return errorResponse("Internal server error", 500);
  }
}
