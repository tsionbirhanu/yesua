import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getAuthenticatedUser } from "@/lib/utils/auth";
import { successResponse, errorResponse } from "@/lib/utils/response";

// ─────────────────────────────────────────────
// GET /api/products/[id]  — public
// ─────────────────────────────────────────────
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    // ── Fetch the product ──
    const { data: product, error } = await supabaseAdmin
      .from("products")
      .select(
        "id, name, description, price, quantity, category, images, is_featured, views_count, average_rating, review_count, seller_id, agent_id, created_at, updated_at",
      )
      .eq("id", id)
      .eq("is_active", true)
      .single();

    if (error || !product) return errorResponse("Product not found", 404);

    // ── Increment views_count asynchronously (fire-and-forget) ──
    supabaseAdmin
      .rpc("increment_product_views", { product_id: id })
      .then(({ error: rpcErr }) => {
        if (rpcErr) {
          // Fallback: direct update if RPC doesn't exist yet
          supabaseAdmin
            .from("products")
            .update({ views_count: (product.views_count ?? 0) + 1 })
            .eq("id", id)
            .then(() => {});
        }
      });

    return successResponse(product);
  } catch (err) {
    console.error("GET /api/products/[id] error:", err);
    return errorResponse("Internal server error", 500);
  }
}

// ─────────────────────────────────────────────
// PATCH /api/products/[id]  — owning seller or linked agent
// ─────────────────────────────────────────────
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { user, error: authError } = await getAuthenticatedUser(req);
    if (authError || !user) return errorResponse("Unauthorized", 401);

    const { id } = await params;

    // ── Fetch existing product ──
    const { data: product, error: fetchError } = await supabaseAdmin
      .from("products")
      .select("id, seller_id, agent_id, is_active")
      .eq("id", id)
      .single();

    if (fetchError || !product) return errorResponse("Product not found", 404);

    // ── Verify ownership ──
    const isOwner = await checkProductOwnership(user.id, product);
    if (!isOwner) {
      return errorResponse("Forbidden: you do not own this product", 403);
    }

    // ── Pick only allowed fields ──
    const body = await req.json();
    const ALLOWED = [
      "name",
      "description",
      "price",
      "quantity",
      "category",
      "images",
      "is_featured",
      "is_active",
    ] as const;

    const updates: Record<string, unknown> = {};
    for (const field of ALLOWED) {
      if (field in body) {
        updates[field] = body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return errorResponse("No valid fields provided to update", 400);
    }

    // ── Basic value validation ──
    if ("price" in updates && Number(updates.price) < 0) {
      return errorResponse("price must be >= 0", 400);
    }
    if ("quantity" in updates && Number(updates.quantity) < 0) {
      return errorResponse("quantity must be >= 0", 400);
    }

    const { data: updated, error: updateError } = await supabaseAdmin
      .from("products")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (updateError) {
      console.error("Product update error:", updateError);
      return errorResponse("Failed to update product", 500);
    }

    return successResponse({
      message: "Product updated successfully",
      product: updated,
    });
  } catch (err) {
    console.error("PATCH /api/products/[id] error:", err);
    return errorResponse("Internal server error", 500);
  }
}

// ─────────────────────────────────────────────
// DELETE /api/products/[id]  — soft delete
// ─────────────────────────────────────────────
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { user, error: authError } = await getAuthenticatedUser(req);
    if (authError || !user) return errorResponse("Unauthorized", 401);

    const { id } = await params;

    // ── Fetch existing product ──
    const { data: product, error: fetchError } = await supabaseAdmin
      .from("products")
      .select("id, seller_id, agent_id, is_active")
      .eq("id", id)
      .single();

    if (fetchError || !product) return errorResponse("Product not found", 404);

    // ── Verify ownership ──
    const isOwner = await checkProductOwnership(user.id, product);
    if (!isOwner) {
      return errorResponse("Forbidden: you do not own this product", 403);
    }

    // ── Soft delete ──
    const { error: deleteError } = await supabaseAdmin
      .from("products")
      .update({ is_active: false })
      .eq("id", id);

    if (deleteError) {
      console.error("Product deactivate error:", deleteError);
      return errorResponse("Failed to deactivate product", 500);
    }

    return successResponse({ message: "Product deactivated" });
  } catch (err) {
    console.error("DELETE /api/products/[id] error:", err);
    return errorResponse("Internal server error", 500);
  }
}

// ─────────────────────────────────────────────
// Helper: check if a user owns a product
// (either as the seller or the linked agent)
// ─────────────────────────────────────────────
async function checkProductOwnership(
  userId: string,
  product: { seller_id: string | null; agent_id: string | null },
): Promise<boolean> {
  // Check seller ownership
  if (product.seller_id) {
    const { data: seller } = await supabaseAdmin
      .from("sellers")
      .select("id")
      .eq("id", product.seller_id)
      .eq("user_id", userId)
      .single();
    if (seller) return true;
  }

  // Check agent ownership
  if (product.agent_id) {
    const { data: agent } = await supabaseAdmin
      .from("agents")
      .select("id")
      .eq("id", product.agent_id)
      .eq("user_id", userId)
      .single();
    if (agent) return true;
  }

  return false;
}
