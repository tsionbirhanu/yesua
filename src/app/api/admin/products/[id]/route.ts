import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { requireRole } from "@/lib/utils/auth";
import { successResponse, errorResponse } from "@/lib/utils/response";

// ─────────────────────────────────────────────
// PATCH /api/admin/products/[id]  — admin only
// ─────────────────────────────────────────────
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { user, response } = await requireRole(req, ["admin"]);
    if (response) return response;
    if (!user) return errorResponse("Unauthorized", 401);

    const { id } = await params;
    const body = await req.json();

    const allowed = ["is_active", "is_featured"] as const;
    const updates: Record<string, unknown> = {};
    for (const field of allowed) {
      if (field in body) updates[field] = body[field];
    }

    if (Object.keys(updates).length === 0) {
      return errorResponse("No valid fields provided", 400);
    }

    const { data, error } = await supabaseAdmin
      .from("products")
      .update(updates)
      .eq("id", id)
      .select("id, name, is_active, is_featured")
      .single();

    if (error) return errorResponse("Update failed", 500);
    return successResponse(data);
  } catch (err) {
    console.error("PATCH /api/admin/products/[id] error:", err);
    return errorResponse("Internal server error", 500);
  }
}
