/**
 * POST /api/payments  — Initiate a payment for an existing order.
 *   - mpesa: real Safaricom Ethiopia STK Push (async, returns pending)
 *   - telebirr / card: simulated immediately to "success"
 *   - cash: stays "pending" until manual confirmation
 * GET  /api/payments  — List payments, role-scoped.
 */

import { NextRequest } from "next/server";
import { randomUUID } from "crypto";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getAuthenticatedUser, requireRole } from "@/lib/utils/auth";
import {
  successResponse,
  errorResponse,
  paginatedResponse,
} from "@/lib/utils/response";

// ─── Safaricom Ethiopia M-Pesa helpers ───────────────────────────────────────

const MPESA_BASE_URL =
  process.env.MPESA_BASE_URL ?? "https://apisandbox.safaricom.et";
const MPESA_SHORTCODE = process.env.MPESA_SHORTCODE ?? "174379";
const MPESA_PASSKEY = process.env.MPESA_PASSKEY ?? "";
const MPESA_CONSUMER_KEY = process.env.MPESA_CONSUMER_KEY ?? "";
const MPESA_CONSUMER_SECRET = process.env.MPESA_CONSUMER_SECRET ?? "";
const MPESA_CALLBACK_URL =
  process.env.MPESA_CALLBACK_URL ??
  `${process.env.NEXT_PUBLIC_APP_URL ?? ""}/api/payments/mpesa-callback`;

async function getMpesaToken(): Promise<string> {
  const credentials = Buffer.from(
    `${MPESA_CONSUMER_KEY}:${MPESA_CONSUMER_SECRET}`,
  ).toString("base64");
  const res = await fetch(
    `${MPESA_BASE_URL}/oauth/v1/generate?grant_type=client_credentials`,
    { headers: { Authorization: `Basic ${credentials}` } },
  );
  if (!res.ok) throw new Error("Failed to get M-Pesa token");
  const data = (await res.json()) as { access_token: string };
  return data.access_token;
}

async function initiateStkPush(
  phone: string,
  amount: number,
  accountRef: string,
  orderId: string,
): Promise<{ CheckoutRequestID: string; ResponseCode: string }> {
  const token = await getMpesaToken();
  const timestamp = new Date()
    .toISOString()
    .replace(/[-:T.Z]/g, "")
    .slice(0, 14);
  const password = Buffer.from(
    `${MPESA_SHORTCODE}${MPESA_PASSKEY}${timestamp}`,
  ).toString("base64");

  const body = {
    BusinessShortCode: MPESA_SHORTCODE,
    Password: password,
    Timestamp: timestamp,
    TransactionType: "CustomerPayBillOnline",
    Amount: Math.round(amount),
    PartyA: phone,
    PartyB: MPESA_SHORTCODE,
    PhoneNumber: phone,
    CallBackURL: MPESA_CALLBACK_URL,
    AccountReference: accountRef,
    TransactionDesc: `YESUA order ${orderId.slice(-8).toUpperCase()}`,
  };

  const res = await fetch(`${MPESA_BASE_URL}/mpesa/stkpush/v1/processrequest`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`STK Push failed: ${err}`);
  }
  return res.json() as Promise<{
    CheckoutRequestID: string;
    ResponseCode: string;
  }>;
}

// ─────────────────────────────────────────────
// POST /api/payments
// ─────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const { user, response } = await requireRole(req, ["buyer"]);
    if (response) return response;

    const body = (await req.json()) as {
      order_id?: string;
      payment_method?: string;
      payment_phone?: string;
      amount?: number;
    };

    const { order_id, payment_method, payment_phone, amount } = body;

    // ── Validation ──────────────────────────────────────────
    if (!order_id) return errorResponse("order_id is required", 400);
    if (!payment_method)
      return errorResponse("payment_method is required", 400);
    if (!["mpesa", "telebirr", "card", "cash"].includes(payment_method))
      return errorResponse(
        "payment_method must be mpesa, telebirr, card, or cash",
        400,
      );
    if (amount == null) return errorResponse("amount is required", 400);

    if (["mpesa", "telebirr"].includes(payment_method) && !payment_phone) {
      return errorResponse("Phone number required for mobile payments", 400);
    }

    // ── Fetch order ─────────────────────────────────────────
    const { data: order, error: orderErr } = await supabaseAdmin
      .from("orders")
      .select("id, buyer_id, seller_id, total_amount, status, product_id")
      .eq("id", order_id)
      .single();

    if (orderErr || !order) return errorResponse("Order not found", 404);
    if (order.buyer_id !== user!.id) return errorResponse("Forbidden", 403);
    if (order.status === "cancelled")
      return errorResponse("Cannot pay for a cancelled order", 400);

    // ── Check for existing successful payment ───────────────
    const { data: existingPayment } = await supabaseAdmin
      .from("payments")
      .select("id, status")
      .eq("order_id", order_id)
      .eq("status", "success")
      .maybeSingle();

    if (existingPayment) return errorResponse("Order already paid", 400);

    // ── Validate amount ─────────────────────────────────────
    if (Math.abs(Number(amount) - Number(order.total_amount)) > 0.01) {
      return errorResponse("Amount does not match order total", 400);
    }

    // ── Generate transaction ID ─────────────────────────────
    const transaction_id = `TXN-${Date.now()}-${randomUUID().slice(0, 8)}`;

    // ── Insert payment row (pending) ────────────────────────
    const { data: payment, error: insertErr } = await supabaseAdmin
      .from("payments")
      .insert({
        order_id,
        buyer_id: user!.id,
        payment_method,
        amount: Number(order.total_amount),
        currency: "ETB",
        transaction_id,
        payment_phone: payment_phone ?? null,
        status: "pending",
        payment_response: {
          initiated_at: new Date().toISOString(),
          method: payment_method,
        },
      })
      .select()
      .single();

    if (insertErr || !payment)
      return errorResponse("Failed to create payment record", 500);

    // ── M-Pesa STK Push (real Safaricom Ethiopia gateway) ───
    if (payment_method === "mpesa") {
      try {
        const stkResult = await initiateStkPush(
          payment_phone!,
          Number(order.total_amount),
          `YESUA-${order_id.slice(-8).toUpperCase()}`,
          order_id,
        );

        // Store CheckoutRequestID for callback matching
        await supabaseAdmin
          .from("payments")
          .update({
            payment_response: {
              initiated_at: new Date().toISOString(),
              method: "mpesa",
              checkout_request_id: stkResult.CheckoutRequestID,
              response_code: stkResult.ResponseCode,
            },
          })
          .eq("id", payment.id);

        return successResponse(
          {
            message:
              "STK Push sent. Complete payment on your phone to confirm the order.",
            payment: { ...payment, status: "pending" },
          },
          201,
        );
      } catch (stkErr) {
        // Roll back the pending payment so buyer can retry
        await supabaseAdmin.from("payments").delete().eq("id", payment.id);
        console.error("STK Push error:", stkErr);
        return errorResponse(
          "M-Pesa payment initiation failed. Please try again.",
          502,
        );
      }
    }

    // ── Simulate telebirr / card as immediately successful ──
    if (payment_method === "telebirr" || payment_method === "card") {
      const { data: updatedPayment } = await supabaseAdmin
        .from("payments")
        .update({ status: "success", paid_at: new Date().toISOString() })
        .eq("id", payment.id)
        .select()
        .single();

      // Notify buyer
      await supabaseAdmin.from("notifications").insert({
        user_id: user!.id,
        title: "Payment Successful",
        body: `Your payment of ETB ${Number(order.total_amount).toLocaleString()} was received.`,
        type: "order",
        reference_id: payment.id,
        reference_type: "payment",
      });

      // Notify seller
      const { data: sellerRow } = await supabaseAdmin
        .from("sellers")
        .select("user_id")
        .eq("id", order.seller_id)
        .single();

      if (sellerRow?.user_id) {
        await supabaseAdmin.from("notifications").insert({
          user_id: sellerRow.user_id,
          title: "Order Confirmed",
          body: `Payment received for order #${order_id.slice(-8).toUpperCase()}. Prepare for shipping.`,
          type: "order",
          reference_id: order_id,
          reference_type: "order",
        });
      }

      return successResponse(
        { message: "Payment successful", payment: updatedPayment ?? payment },
        201,
      );
    }

    // ── Cash: stays pending ─────────────────────────────────
    return successResponse(
      {
        message:
          "Cash payment recorded. Order will be confirmed on cash receipt.",
        payment,
      },
      201,
    );
  } catch (err) {
    console.error("POST /api/payments error:", err);
    return errorResponse("Internal server error", 500);
  }
}

// ─────────────────────────────────────────────
// GET /api/payments  — authenticated, role-scoped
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
    const order_id = searchParams.get("order_id") ?? "";
    const status = searchParams.get("status") ?? "";
    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
    const limit = Math.min(
      50,
      Math.max(1, parseInt(searchParams.get("limit") ?? "20", 10)),
    );
    const offset = (page - 1) * limit;

    let query = supabaseAdmin
      .from("payments")
      .select(
        `id, order_id, buyer_id, payment_method, amount, currency,
         transaction_id, payment_phone, status, paid_at,
         refunded_at, refund_reason, created_at,
         order:orders(id, status, total_amount, seller_id, agent_id,
           product:products(name, images))`,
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
      // Filter via joined orders
      query = query.eq("order.seller_id", sellerRow.id);
    } else if (userData.role === "agent") {
      const { data: agentRow } = await supabaseAdmin
        .from("agents")
        .select("id")
        .eq("user_id", user.id)
        .single();
      if (!agentRow) return errorResponse("Agent profile not found", 404);
      query = query.eq("order.agent_id", agentRow.id);
    }
    // admin: no filter

    if (order_id) query = query.eq("order_id", order_id);
    if (status) query = query.eq("status", status);

    const { data, error, count } = await query;
    if (error) return errorResponse("Failed to fetch payments", 500);

    return paginatedResponse(data ?? [], count ?? 0, page, limit);
  } catch (err) {
    console.error("GET /api/payments error:", err);
    return errorResponse("Internal server error", 500);
  }
}
