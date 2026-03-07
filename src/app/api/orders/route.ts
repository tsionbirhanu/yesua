import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getAuthenticatedUser, requireRole } from "@/lib/utils/auth";
import {
  successResponse,
  errorResponse,
  paginatedResponse,
} from "@/lib/utils/response";

// ─────────────────────────────────────────────
// POST /api/orders  — buyer only
// ─────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const { user, response } = await requireRole(req, ["buyer"]);
    if (response) return response;

    const body = await req.json();
    const {
      product_id,
      quantity,
      delivery_address,
      delivery_notes,
    }: {
      product_id?: string;
      quantity?: number;
      delivery_address?: string;
      delivery_notes?: string;
    } = body;

    // ── Validation ─────────────────────────────────────────
    if (!product_id) return errorResponse("product_id is required", 400);
    if (!quantity || quantity < 1)
      return errorResponse("quantity must be at least 1", 400);
    if (!delivery_address)
      return errorResponse("delivery_address is required", 400);

    // ── Fetch product ───────────────────────────────────────
    const { data: product, error: productError } = await supabaseAdmin
      .from("products")
      .select("id, name, price, quantity, seller_id, agent_id, is_active")
      .eq("id", product_id)
      .single();

    if (productError || !product)
      return errorResponse("Product not found", 404);
    if (!product.is_active)
      return errorResponse("Product is not available", 400);
    if (product.quantity < quantity)
      return errorResponse(
        `Only ${product.quantity} unit(s) available in stock`,
        400,
      );

    // ── Calculate amounts ───────────────────────────────────
    const unit_price: number = product.price;
    const total_amount: number = unit_price * quantity;

    // ── Insert order ────────────────────────────────────────
    const { data: order, error: orderError } = await supabaseAdmin
      .from("orders")
      .insert({
        buyer_id: user!.id,
        seller_id: product.seller_id,
        product_id: product.id,
        agent_id: product.agent_id ?? null,
        quantity,
        unit_price,
        total_amount,
        status: "pending",
        delivery_address,
        delivery_notes: delivery_notes ?? null,
      })
      .select()
      .single();

    if (orderError || !order)
      return errorResponse("Failed to create order", 500);

    // ── Status history ──────────────────────────────────────
    await supabaseAdmin.from("order_status_history").insert({
      order_id: order.id,
      old_status: null,
      new_status: "pending",
      changed_by: user!.id,
      note: "Order placed",
    });

    // ── Notify seller ───────────────────────────────────────
    const { data: sellerRow } = await supabaseAdmin
      .from("sellers")
      .select("user_id")
      .eq("id", product.seller_id)
      .single();

    if (sellerRow?.user_id) {
      await supabaseAdmin.from("notifications").insert({
        user_id: sellerRow.user_id,
        title: "New Order Received",
        body: `You have a new order for ${product.name}`,
        type: "new_order",
        reference_id: order.id,
        reference_type: "order",
      });
    }

    return successResponse(
      { message: "Order placed successfully", order },
      201,
    );
  } catch (err) {
    console.error("POST /api/orders error:", err);
    return errorResponse("Internal server error", 500);
  }
}

// ─────────────────────────────────────────────
// GET /api/orders  — authenticated, role-scoped
// ─────────────────────────────────────────────
export async function GET(req: NextRequest) {
  try {
    const { user, error: authError } = await getAuthenticatedUser(req);
    if (authError || !user) return errorResponse("Unauthorized", 401);

    const { data: userData } = await supabaseAdmin
      .from("users")
      .select("role, is_active")
      .eq("id", user.id)
      .single();

    if (!userData || !userData.is_active)
      return errorResponse("Forbidden", 403);

    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status") ?? "";
    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
    const limit = Math.min(
      50,
      Math.max(1, parseInt(searchParams.get("limit") ?? "20", 10)),
    );
    const offset = (page - 1) * limit;

    let query = supabaseAdmin
      .from("orders")
      .select(
        `id, quantity, unit_price, total_amount, status,
         delivery_address, delivery_notes, cancelled_reason,
         created_at, updated_at,
         product:products(name, images, category),
         buyer:users!orders_buyer_id_fkey(full_name, email)`,
        { count: "exact" },
      )
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    // ── Scope by role ───────────────────────────────────────
    if (userData.role === "buyer") {
      query = query.eq("buyer_id", user.id);
    } else if (userData.role === "seller") {
      const { data: sellerRow } = await supabaseAdmin
        .from("sellers")
        .select("id")
        .eq("user_id", user.id)
        .single();

      if (!sellerRow) return errorResponse("Seller profile not found", 404);
      query = query.eq("seller_id", sellerRow.id);
    } else if (userData.role === "agent") {
      const { data: agentRow } = await supabaseAdmin
        .from("agents")
        .select("id")
        .eq("user_id", user.id)
        .single();

      if (!agentRow) return errorResponse("Agent profile not found", 404);
      query = query.eq("agent_id", agentRow.id);
    }
    // admin: no additional filter

    if (status) query = query.eq("status", status);

    const { data, error, count } = await query;

    if (error) return errorResponse("Failed to fetch orders", 500);

    return paginatedResponse(data ?? [], count ?? 0, page, limit);
  } catch (err) {
    console.error("GET /api/orders error:", err);
    return errorResponse("Internal server error", 500);
  }
}
