/**
 * GET   /api/payments/[id] — Fetch full payment detail with access control.
 * PATCH /api/payments/[id] — Admin-only status transition (success/failed/refunded).
 */

import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getAuthenticatedUser, requireRole } from "@/lib/utils/auth";
import { successResponse, errorResponse } from "@/lib/utils/response";

// Valid admin-only status transitions
const ALLOWED_TRANSITIONS: Record<string, string[]> = {
  pending: ["success", "failed"],
  success: ["refunded"],
  failed: [],
  refunded: [],
};

// ─────────────────────────────────────────────
// GET /api/payments/[id]
// ─────────────────────────────────────────────
export async function GET(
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

    const { data: payment, error: payErr } = await supabaseAdmin
      .from("payments")
      .select(
        `id, order_id, buyer_id, payment_method, amount, currency,
         transaction_id, payment_phone, status, payment_response,
         paid_at, refunded_at, refund_reason, created_at, updated_at,
         order:orders(
           id, status, quantity, total_amount, delivery_address,
           seller_id, agent_id,
           product:products(name, images, category),
           buyer:users!orders_buyer_id_fkey(full_name, email, phone)
         )`,
      )
      .eq("id", id)
      .single();

    if (payErr || !payment) return errorResponse("Payment not found", 404);

    // ── Access control ──────────────────────────────────────
    const order = payment.order as unknown as {
      seller_id: string;
      agent_id: string | null;
    } | null;

    if (userData.role === "buyer") {
      if (payment.buyer_id !== user.id) return errorResponse("Forbidden", 403);
    } else if (userData.role === "seller") {
      const { data: sellerRow } = await supabaseAdmin
        .from("sellers")
        .select("id")
        .eq("user_id", user.id)
        .single();
      if (!sellerRow || order?.seller_id !== sellerRow.id)
        return errorResponse("Forbidden", 403);
    } else if (userData.role === "agent") {
      const { data: agentRow } = await supabaseAdmin
        .from("agents")
        .select("id")
        .eq("user_id", user.id)
        .single();
      if (!agentRow || order?.agent_id !== agentRow.id)
        return errorResponse("Forbidden", 403);
    }
    // admin: always allowed

    return successResponse(payment);
  } catch (err) {
    console.error("GET /api/payments/[id] error:", err);
    return errorResponse("Internal server error", 500);
  }
}

// ─────────────────────────────────────────────
// PATCH /api/payments/[id]  — admin only
// ─────────────────────────────────────────────
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const { user, response } = await requireRole(req, ["admin"]);
    if (response) return response;

    const body = (await req.json()) as {
      status?: string;
      refund_reason?: string;
    };

    const { status: newStatus, refund_reason } = body;

    if (!newStatus) return errorResponse("status is required", 400);
    if (!["success", "failed", "refunded"].includes(newStatus))
      return errorResponse("status must be success, failed, or refunded", 400);

    // ── Fetch current payment ───────────────────────────────
    const { data: payment, error: payErr } = await supabaseAdmin
      .from("payments")
      .select("id, status, amount, buyer_id, order_id")
      .eq("id", id)
      .single();

    if (payErr || !payment) return errorResponse("Payment not found", 404);

    // ── Validate transition ─────────────────────────────────
    const allowed = ALLOWED_TRANSITIONS[payment.status as string] ?? [];
    if (!allowed.includes(newStatus)) {
      return errorResponse(
        `Cannot transition payment from "${payment.status}" to "${newStatus}"`,
        400,
      );
    }

    if (newStatus === "refunded" && !refund_reason) {
      return errorResponse(
        "refund_reason is required when status is refunded",
        400,
      );
    }

    // ── Build update object ─────────────────────────────────
    const updateData: Record<string, unknown> = { status: newStatus };
    if (newStatus === "success") {
      updateData.paid_at = new Date().toISOString();
    }
    if (newStatus === "refunded") {
      updateData.refunded_at = new Date().toISOString();
      updateData.refund_reason = refund_reason;
    }

    // ── Update payment (DB trigger handles order sync) ──────
    const { data: updated, error: updateErr } = await supabaseAdmin
      .from("payments")
      .update(updateData)
      .eq("id", id)
      .select()
      .single();

    if (updateErr) return errorResponse("Failed to update payment", 500);

    // ── Notify buyer on refund ──────────────────────────────
    if (newStatus === "refunded") {
      await supabaseAdmin.from("notifications").insert({
        user_id: payment.buyer_id,
        title: "Refund Processed",
        body: `Your payment of ETB ${Number(payment.amount).toLocaleString()} has been refunded. Reason: ${refund_reason}`,
        type: "order",
        reference_id: payment.id,
        reference_type: "payment",
      });
    }

    return successResponse(updated);
  } catch (err) {
    console.error("PATCH /api/payments/[id] error:", err);
    return errorResponse("Internal server error", 500);
  }
}
