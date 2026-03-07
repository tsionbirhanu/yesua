import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getAuthenticatedUser } from "@/lib/utils/auth";
import { successResponse, errorResponse } from "@/lib/utils/response";

// ─────────────────────────────────────────────────────────────────
// Valid status transitions per role
// ─────────────────────────────────────────────────────────────────
const BUYER_TRANSITIONS: Record<string, string[]> = {
  pending: ["cancelled"],
};

const SELLER_AGENT_TRANSITIONS: Record<string, string[]> = {
  pending: ["confirmed"],
  confirmed: ["shipped"],
  shipped: ["delivered"],
};

function isTransitionAllowed(
  role: string,
  currentStatus: string,
  newStatus: string,
): boolean {
  if (role === "admin") return true;
  if (role === "buyer") {
    return (BUYER_TRANSITIONS[currentStatus] ?? []).includes(newStatus);
  }
  if (role === "seller" || role === "agent") {
    return (SELLER_AGENT_TRANSITIONS[currentStatus] ?? []).includes(newStatus);
  }
  return false;
}

// ─────────────────────────────────────────────────────────────────
// GET /api/orders/[id]  — authenticated, access-controlled
// ─────────────────────────────────────────────────────────────────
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

    // ── Fetch order ─────────────────────────────────────────
    const { data: order, error: orderError } = await supabaseAdmin
      .from("orders")
      .select(
        `id, buyer_id, seller_id, agent_id, quantity, unit_price,
         total_amount, status, delivery_address, delivery_notes,
         cancelled_reason, created_at, updated_at,
         product:products(name, description, images, category, price),
         buyer:users!orders_buyer_id_fkey(full_name, email, phone)`,
      )
      .eq("id", id)
      .single();

    if (orderError || !order) return errorResponse("Order not found", 404);

    // ── Access control ──────────────────────────────────────
    const role = userData.role;
    let hasAccess = false;

    if (role === "admin") {
      hasAccess = true;
    } else if (role === "buyer") {
      hasAccess = order.buyer_id === user.id;
    } else if (role === "seller") {
      const { data: sellerRow } = await supabaseAdmin
        .from("sellers")
        .select("id")
        .eq("user_id", user.id)
        .single();
      hasAccess = sellerRow?.id === order.seller_id;
    } else if (role === "agent") {
      const { data: agentRow } = await supabaseAdmin
        .from("agents")
        .select("id")
        .eq("user_id", user.id)
        .single();
      hasAccess = agentRow?.id === order.agent_id;
    }

    if (!hasAccess) return errorResponse("Forbidden", 403);

    // ── Fetch seller info ───────────────────────────────────
    const { data: sellerDetails } = await supabaseAdmin
      .from("sellers")
      .select("shop_name, user:users!sellers_user_id_fkey(full_name, phone)")
      .eq("id", order.seller_id)
      .single();

    // ── Fetch status history ────────────────────────────────
    const { data: statusHistory } = await supabaseAdmin
      .from("order_status_history")
      .select("id, old_status, new_status, note, created_at")
      .eq("order_id", id)
      .order("created_at", { ascending: true });

    // ── Fetch latest payment ────────────────────────────────
    const { data: payment } = await supabaseAdmin
      .from("payments")
      .select(
        "id, payment_method, amount, currency, status, transaction_id, paid_at",
      )
      .eq("order_id", id)
      .order("created_at", { ascending: false })
      .limit(1)
      .single();

    return successResponse({
      ...order,
      seller: sellerDetails ?? null,
      status_history: statusHistory ?? [],
      payment: payment ?? null,
    });
  } catch (err) {
    console.error("GET /api/orders/[id] error:", err);
    return errorResponse("Internal server error", 500);
  }
}

// ─────────────────────────────────────────────────────────────────
// PATCH /api/orders/[id]  — authenticated, role-based transitions
// ─────────────────────────────────────────────────────────────────
export async function PATCH(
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

    const body = await req.json();
    const {
      status: newStatus,
      cancelled_reason,
      delivery_notes,
    }: {
      status?: string;
      cancelled_reason?: string;
      delivery_notes?: string;
    } = body;

    // ── Fetch current order ─────────────────────────────────
    const { data: order, error: orderError } = await supabaseAdmin
      .from("orders")
      .select("id, buyer_id, seller_id, agent_id, status")
      .eq("id", id)
      .single();

    if (orderError || !order) return errorResponse("Order not found", 404);

    // ── Access control ──────────────────────────────────────
    const role = userData.role;
    let hasAccess = false;

    if (role === "admin") {
      hasAccess = true;
    } else if (role === "buyer") {
      hasAccess = order.buyer_id === user.id;
    } else if (role === "seller") {
      const { data: sellerRow } = await supabaseAdmin
        .from("sellers")
        .select("id")
        .eq("user_id", user.id)
        .single();
      hasAccess = sellerRow?.id === order.seller_id;
    } else if (role === "agent") {
      const { data: agentRow } = await supabaseAdmin
        .from("agents")
        .select("id")
        .eq("user_id", user.id)
        .single();
      hasAccess = agentRow?.id === order.agent_id;
    }

    if (!hasAccess) return errorResponse("Forbidden", 403);

    // ── Build update payload ────────────────────────────────
    const updates: Record<string, unknown> = {};

    if (newStatus) {
      if (!isTransitionAllowed(role, order.status, newStatus)) {
        return errorResponse(
          `Invalid status transition: ${order.status} → ${newStatus}`,
          400,
        );
      }

      if (newStatus === "cancelled" && !cancelled_reason) {
        return errorResponse(
          "cancelled_reason is required when cancelling an order",
          400,
        );
      }

      updates.status = newStatus;
      if (newStatus === "cancelled") {
        updates.cancelled_reason = cancelled_reason;
      }
    }

    if (delivery_notes !== undefined) {
      updates.delivery_notes = delivery_notes;
    }

    if (Object.keys(updates).length === 0) {
      return errorResponse("No valid fields to update", 400);
    }

    // ── Apply update ────────────────────────────────────────
    const { data: updatedOrder, error: updateError } = await supabaseAdmin
      .from("orders")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (updateError || !updatedOrder)
      return errorResponse("Failed to update order", 500);

    // ── Status history ──────────────────────────────────────
    if (newStatus) {
      await supabaseAdmin.from("order_status_history").insert({
        order_id: id,
        old_status: order.status,
        new_status: newStatus,
        changed_by: user.id,
        note: newStatus === "cancelled" ? cancelled_reason : null,
      });

      // ── Notify buyer when seller/agent/admin updates status ─
      if (role !== "buyer") {
        await supabaseAdmin.from("notifications").insert({
          user_id: order.buyer_id,
          title: "Order Update",
          body: `Your order is now ${newStatus}`,
          type: "order_update",
          reference_id: id,
          reference_type: "order",
        });
      }
    }

    return successResponse({ message: "Order updated", order: updatedOrder });
  } catch (err) {
    console.error("PATCH /api/orders/[id] error:", err);
    return errorResponse("Internal server error", 500);
  }
}
