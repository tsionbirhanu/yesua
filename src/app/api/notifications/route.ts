/**
 * GET /api/notifications
 * Returns paginated notifications for the authenticated user,
 * newest first, with a total unread_count in the response.
 */

import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getAuthenticatedUser } from "@/lib/utils/auth";
import { errorResponse, paginatedResponse } from "@/lib/utils/response";
import { NextResponse } from "next/server";
import type { PaginatedResponse } from "@/types";

// ─────────────────────────────────────────────
// GET /api/notifications
// ─────────────────────────────────────────────
export async function GET(req: NextRequest) {
  try {
    const { user, error: authError } = await getAuthenticatedUser(req);
    if (authError || !user) return errorResponse("Unauthorized", 401);

    const { data: userData } = await supabaseAdmin
      .from("users")
      .select("is_active")
      .eq("id", user.id)
      .single();

    if (!userData?.is_active) return errorResponse("Forbidden", 403);

    const { searchParams } = new URL(req.url);
    const is_read = searchParams.get("is_read"); // "true" | "false" | null
    const type = searchParams.get("type") ?? ""; // system|order|message|promo
    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
    const limit = Math.min(
      50,
      Math.max(1, parseInt(searchParams.get("limit") ?? "20", 10)),
    );
    const offset = (page - 1) * limit;

    let query = supabaseAdmin
      .from("notifications")
      .select(
        "id, title, body, type, is_read, reference_id, reference_type, created_at",
        { count: "exact" },
      )
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (is_read !== null) {
      query = query.eq("is_read", is_read === "true");
    }
    if (type) query = query.eq("type", type);

    const { data, error, count } = await query;
    if (error) return errorResponse("Failed to fetch notifications", 500);

    // ── Fetch total unread count ────────────────────────────
    const { count: unreadCount } = await supabaseAdmin
      .from("notifications")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("is_read", false);

    // Inject unread_count into the paginated envelope
    const body: PaginatedResponse<(typeof data)[number]> & {
      unread_count: number;
    } = {
      success: true,
      data: data ?? [],
      count: count ?? 0,
      page,
      pageSize: limit,
      totalPages: Math.ceil((count ?? 0) / limit),
      error: null,
      unread_count: unreadCount ?? 0,
    };

    return NextResponse.json(body, { status: 200 });
  } catch (err) {
    console.error("GET /api/notifications error:", err);
    return errorResponse("Internal server error", 500);
  }
}
