/**
 * POST /api/notifications/mark-all-read
 * Marks every unread notification for the authenticated user as read.
 */

import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getAuthenticatedUser } from "@/lib/utils/auth";
import { successResponse, errorResponse } from "@/lib/utils/response";

export async function POST(req: NextRequest) {
  try {
    const { user, error: authError } = await getAuthenticatedUser(req);
    if (authError || !user) return errorResponse("Unauthorized", 401);

    // Count unread first so we can report how many were updated
    const { count: unreadCount } = await supabaseAdmin
      .from("notifications")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("is_read", false);

    if (!unreadCount || unreadCount === 0) {
      return successResponse({
        message: "No unread notifications",
        updated_count: 0,
      });
    }

    const { error: updateErr } = await supabaseAdmin
      .from("notifications")
      .update({ is_read: true })
      .eq("user_id", user.id)
      .eq("is_read", false);

    if (updateErr) {
      return errorResponse("Failed to mark notifications as read", 500);
    }

    return successResponse({
      message: "All notifications marked as read",
      updated_count: unreadCount,
    });
  } catch (err) {
    console.error("POST /api/notifications/mark-all-read error:", err);
    return errorResponse("Internal server error", 500);
  }
}
