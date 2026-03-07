/**
 * PATCH  /api/notifications/[id] — Mark a notification as read/unread.
 * DELETE /api/notifications/[id] — Delete a notification (owner only).
 */

import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getAuthenticatedUser } from "@/lib/utils/auth";
import { successResponse, errorResponse } from "@/lib/utils/response";

type Params = { params: Promise<{ id: string }> };

// ─────────────────────────────────────────────
// PATCH /api/notifications/[id]
// ─────────────────────────────────────────────
export async function PATCH(req: NextRequest, { params }: Params) {
  try {
    const { id } = await params;
    const { user, error: authError } = await getAuthenticatedUser(req);
    if (authError || !user) return errorResponse("Unauthorized", 401);

    const body = (await req.json()) as { is_read?: boolean };
    if (typeof body.is_read !== "boolean") {
      return errorResponse("is_read (boolean) is required", 400);
    }

    // ── Fetch notification ──────────────────────────────────
    const { data: notif, error: findErr } = await supabaseAdmin
      .from("notifications")
      .select("id, user_id")
      .eq("id", id)
      .single();

    if (findErr || !notif) return errorResponse("Notification not found", 404);
    if (notif.user_id !== user.id) return errorResponse("Forbidden", 403);

    // ── Update ──────────────────────────────────────────────
    const { data: updated, error: updateErr } = await supabaseAdmin
      .from("notifications")
      .update({ is_read: body.is_read })
      .eq("id", id)
      .select()
      .single();

    if (updateErr) return errorResponse("Failed to update notification", 500);

    return successResponse(updated);
  } catch (err) {
    console.error("PATCH /api/notifications/[id] error:", err);
    return errorResponse("Internal server error", 500);
  }
}

// ─────────────────────────────────────────────
// DELETE /api/notifications/[id]
// ─────────────────────────────────────────────
export async function DELETE(req: NextRequest, { params }: Params) {
  try {
    const { id } = await params;
    const { user, error: authError } = await getAuthenticatedUser(req);
    if (authError || !user) return errorResponse("Unauthorized", 401);

    // ── Fetch notification ──────────────────────────────────
    const { data: notif, error: findErr } = await supabaseAdmin
      .from("notifications")
      .select("id, user_id")
      .eq("id", id)
      .single();

    if (findErr || !notif) return errorResponse("Notification not found", 404);
    if (notif.user_id !== user.id) return errorResponse("Forbidden", 403);

    // ── Delete ──────────────────────────────────────────────
    const { error: deleteErr } = await supabaseAdmin
      .from("notifications")
      .delete()
      .eq("id", id);

    if (deleteErr) return errorResponse("Failed to delete notification", 500);

    return successResponse({ message: "Notification deleted" });
  } catch (err) {
    console.error("DELETE /api/notifications/[id] error:", err);
    return errorResponse("Internal server error", 500);
  }
}
