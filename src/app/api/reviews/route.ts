/**
 * POST /api/reviews — Buyer submits a review for a delivered order.
 * GET  /api/reviews — Public listing of reviews, filter by product_id.
 */

import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getAuthenticatedUser, requireRole } from "@/lib/utils/auth";
import {
  successResponse,
  errorResponse,
  paginatedResponse,
} from "@/lib/utils/response";

// ─────────────────────────────────────────────
// POST /api/reviews
// ─────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const { user, response } = await requireRole(req, ["buyer"]);
    if (response) return response;

    const body = (await req.json()) as {
      product_id?: string;
      order_id?: string;
      rating?: number;
      review_text?: string;
    };

    const { product_id, order_id, rating, review_text } = body;

    // ── Validation ──────────────────────────────────────────
    if (!product_id) return errorResponse("product_id is required", 400);
    if (!order_id) return errorResponse("order_id is required", 400);
    if (rating == null) return errorResponse("rating is required", 400);

    const ratingInt = Math.round(rating);
    if (!Number.isInteger(ratingInt) || ratingInt < 1 || ratingInt > 5) {
      return errorResponse("Rating must be between 1 and 5", 400);
    }

    // ── Fetch order ─────────────────────────────────────────
    const { data: order, error: orderErr } = await supabaseAdmin
      .from("orders")
      .select("id, buyer_id, status, product_id, seller_id")
      .eq("id", order_id)
      .single();

    if (orderErr || !order) return errorResponse("Order not found", 404);
    if (order.buyer_id !== user!.id) return errorResponse("Forbidden", 403);
    if (order.status !== "delivered") {
      return errorResponse("You can only review delivered orders", 400);
    }
    if (order.product_id !== product_id) {
      return errorResponse("Product does not match order", 400);
    }

    // ── Check duplicate ─────────────────────────────────────
    const { data: existing } = await supabaseAdmin
      .from("product_reviews")
      .select("id")
      .eq("product_id", product_id)
      .eq("buyer_id", user!.id)
      .eq("order_id", order_id)
      .maybeSingle();

    if (existing) {
      return errorResponse("You have already reviewed this product", 409);
    }

    // ── Fetch product name for notification ─────────────────
    const { data: product } = await supabaseAdmin
      .from("products")
      .select("name")
      .eq("id", product_id)
      .single();

    // ── Fetch buyer name ────────────────────────────────────
    const { data: buyerRow } = await supabaseAdmin
      .from("users")
      .select("full_name")
      .eq("id", user!.id)
      .single();

    // ── Insert review ───────────────────────────────────────
    const { data: review, error: insertErr } = await supabaseAdmin
      .from("product_reviews")
      .insert({
        product_id,
        buyer_id: user!.id,
        order_id,
        rating: ratingInt,
        review_text: review_text ?? null,
        is_verified_purchase: true,
      })
      .select()
      .single();

    if (insertErr || !review) {
      return errorResponse("Failed to submit review", 500);
    }

    // ── Notify seller ───────────────────────────────────────
    const { data: sellerRow } = await supabaseAdmin
      .from("sellers")
      .select("user_id")
      .eq("id", order.seller_id)
      .single();

    if (sellerRow?.user_id) {
      const buyerName = buyerRow?.full_name ?? "A buyer";
      const productName = product?.name ?? "a product";
      await supabaseAdmin.from("notifications").insert({
        user_id: sellerRow.user_id,
        title: "New Product Review",
        body: `${buyerName} left a ${ratingInt}★ review on ${productName}`,
        type: "order",
        reference_id: product_id,
        reference_type: "product",
      });
    }

    return successResponse({ message: "Review submitted", review }, 201);
  } catch (err) {
    console.error("POST /api/reviews error:", err);
    return errorResponse("Internal server error", 500);
  }
}

// ─────────────────────────────────────────────
// GET /api/reviews  — public
// ─────────────────────────────────────────────
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const product_id = searchParams.get("product_id") ?? "";
    const sort = searchParams.get("sort") ?? "newest"; // newest|highest|lowest
    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
    const limit = Math.min(
      50,
      Math.max(1, parseInt(searchParams.get("limit") ?? "10", 10)),
    );
    const offset = (page - 1) * limit;

    if (!product_id) return errorResponse("product_id is required", 400);

    type OrderOptions = { ascending: boolean };
    const orderMap: Record<string, { column: string; options: OrderOptions }> =
      {
        newest: { column: "created_at", options: { ascending: false } },
        highest: { column: "rating", options: { ascending: false } },
        lowest: { column: "rating", options: { ascending: true } },
      };
    const orderBy = orderMap[sort] ?? orderMap["newest"];

    const { data, error, count } = await supabaseAdmin
      .from("product_reviews")
      .select(
        `id, rating, review_text, is_verified_purchase, created_at,
         buyer:users!product_reviews_buyer_id_fkey(full_name)`,
        { count: "exact" },
      )
      .eq("product_id", product_id)
      .order(orderBy.column, orderBy.options)
      .range(offset, offset + limit - 1);

    if (error) return errorResponse("Failed to fetch reviews", 500);

    // Trim buyer name to first name only for privacy
    const sanitized = (data ?? []).map((r) => ({
      ...r,
      buyer: {
        full_name:
          (
            r.buyer as unknown as { full_name: string } | null
          )?.full_name?.split(" ")[0] ?? "Buyer",
      },
    }));

    return paginatedResponse(sanitized, count ?? 0, page, limit);
  } catch (err) {
    console.error("GET /api/reviews error:", err);
    return errorResponse("Internal server error", 500);
  }
}
