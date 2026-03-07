/**
 * POST /api/payments/mpesa-callback
 * Receives the async Safaricom Ethiopia M-Pesa STK Push result.
 * Matches the payment by CheckoutRequestID stored in payment_response,
 * then updates the payment status and sends notifications.
 * This endpoint must be publicly accessible (no auth header from Safaricom).
 */

import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { successResponse, errorResponse } from "@/lib/utils/response";

/* ── Safaricom Ethiopia STK callback body ──────────────────────────────────
   {
     Body: {
       stkCallback: {
         MerchantRequestID: string,
         CheckoutRequestID: string,
         ResultCode: number,   // 0 = success
         ResultDesc: string,
         CallbackMetadata?: {
           Item: Array<{ Name: string; Value?: string | number }>
         }
       }
     }
   }
─────────────────────────────────────────────────────────────────────────── */

type StkCallbackItem = { Name: string; Value?: string | number };

type MpesaCallbackBody = {
  Body: {
    stkCallback: {
      MerchantRequestID: string;
      CheckoutRequestID: string;
      ResultCode: number;
      ResultDesc: string;
      CallbackMetadata?: { Item: StkCallbackItem[] };
    };
  };
};

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as MpesaCallbackBody;
    const callback = body?.Body?.stkCallback;

    if (!callback?.CheckoutRequestID) {
      return errorResponse("Invalid callback payload", 400);
    }

    const { CheckoutRequestID, ResultCode, ResultDesc, CallbackMetadata } =
      callback;

    // ── Find the payment by CheckoutRequestID stored in payment_response ──
    const { data: payments, error: findErr } = await supabaseAdmin
      .from("payments")
      .select("id, amount, buyer_id, order_id, payment_response")
      .eq("status", "pending")
      .filter(
        "payment_response->>checkout_request_id",
        "eq",
        CheckoutRequestID,
      );

    if (findErr || !payments || payments.length === 0) {
      console.error(
        "M-Pesa callback: payment not found for",
        CheckoutRequestID,
      );
      // Always return 200 to Safaricom so they don't retry
      return successResponse({ message: "acknowledged" });
    }

    const payment = payments[0];
    const success = ResultCode === 0;

    // ── Extract M-Pesa Receipt Number from metadata if present ────────────
    let mpesaReceiptNumber: string | undefined;
    if (success && CallbackMetadata?.Item) {
      const receiptItem = CallbackMetadata.Item.find(
        (i) => i.Name === "MpesaReceiptNumber",
      );
      mpesaReceiptNumber = receiptItem?.Value
        ? String(receiptItem.Value)
        : undefined;
    }

    const updateData: Record<string, unknown> = {
      status: success ? "success" : "failed",
      payment_response: {
        ...(payment.payment_response as Record<string, unknown>),
        result_code: ResultCode,
        result_desc: ResultDesc,
        mpesa_receipt: mpesaReceiptNumber ?? null,
        completed_at: new Date().toISOString(),
      },
    };
    if (success) updateData.paid_at = new Date().toISOString();

    await supabaseAdmin
      .from("payments")
      .update(updateData)
      .eq("id", payment.id);

    if (success) {
      // ── Notify buyer ────────────────────────────────────────────────────
      await supabaseAdmin.from("notifications").insert({
        user_id: payment.buyer_id,
        title: "Payment Successful",
        body: `Your M-Pesa payment of ETB ${Number(payment.amount).toLocaleString()} was received${mpesaReceiptNumber ? ` (Ref: ${mpesaReceiptNumber})` : ""}.`,
        type: "order",
        reference_id: payment.id,
        reference_type: "payment",
      });

      // ── Notify seller (look up via order) ───────────────────────────────
      const { data: orderRow } = await supabaseAdmin
        .from("orders")
        .select("seller_id")
        .eq("id", payment.order_id)
        .single();

      if (orderRow?.seller_id) {
        const { data: sellerRow } = await supabaseAdmin
          .from("sellers")
          .select("user_id")
          .eq("id", orderRow.seller_id)
          .single();

        if (sellerRow?.user_id) {
          await supabaseAdmin.from("notifications").insert({
            user_id: sellerRow.user_id,
            title: "Order Confirmed",
            body: `M-Pesa payment received for order #${payment.order_id.slice(-8).toUpperCase()}. Prepare for shipping.`,
            type: "order",
            reference_id: payment.order_id,
            reference_type: "order",
          });
        }
      }
    } else {
      // ── Notify buyer of failure ──────────────────────────────────────────
      await supabaseAdmin.from("notifications").insert({
        user_id: payment.buyer_id,
        title: "Payment Failed",
        body: `M-Pesa payment failed: ${ResultDesc}. Please try again.`,
        type: "order",
        reference_id: payment.id,
        reference_type: "payment",
      });
    }

    return successResponse({ message: "Callback processed" });
  } catch (err) {
    console.error("POST /api/payments/mpesa-callback error:", err);
    // Always return 200 so Safaricom doesn't retry endlessly
    return successResponse({ message: "acknowledged" });
  }
}
