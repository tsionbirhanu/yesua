import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { requireRole } from "@/lib/utils/auth";
import { errorResponse, successResponse } from "@/lib/utils/response";

type UpdateCreatorBody = {
  full_name?: string;
  phone?: string;
  location?: string;
  bio?: string;
  shop_name?: string;
  shop_description?: string;
  profile_picture?: string;
  years_of_experience?: number;
  verification_status?: "pending" | "approved" | "rejected";
  verification_note?: string;
  is_verified?: boolean;
  is_active?: boolean;
};

// GET /api/admin/creators/[id]
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { response } = await requireRole(req, [
      "admin",
      "agent",
      "seller",
      "buyer",
      "guest",
    ]);
    if (response) return response;

    const { id } = await params;

    const { data: creator, error } = await supabaseAdmin
      .from("sellers")
      .select(
        "id, user_id, national_id, full_name, phone, bio, location, profile_picture, shop_name, shop_description, verification_status, verification_note, verified_at, is_verified, is_active, years_of_experience, created_at, updated_at",
      )
      .eq("id", id)
      .single();

    if (error || !creator) return errorResponse("Creator not found", 404);

    const [
      { count: activeListings },
      { count: pendingOrders },
      { data: recentOrders },
    ] = await Promise.all([
      supabaseAdmin
        .from("products")
        .select("id", { count: "exact", head: true })
        .eq("seller_id", id)
        .eq("is_active", true),
      supabaseAdmin
        .from("orders")
        .select("id", { count: "exact", head: true })
        .eq("seller_id", id)
        .eq("status", "pending"),
      supabaseAdmin
        .from("orders")
        .select("id, product_id, status, total_amount, created_at")
        .eq("seller_id", id)
        .order("created_at", { ascending: false })
        .limit(5),
    ]);

    return successResponse({
      ...creator,
      active_listings_count: activeListings ?? 0,
      pending_orders_count: pendingOrders ?? 0,
      recent_orders: recentOrders ?? [],
    });
  } catch (err) {
    console.error("GET /api/admin/creators/[id] internal error:", err);
    return errorResponse("Internal server error", 500);
  }
}

// PATCH /api/admin/creators/[id]
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { user, response } = await requireRole(req, [
      "admin",
      "agent",
      "seller",
      "buyer",
      "guest",
    ]);
    if (response) return response;

    const { id } = await params;
    const body: UpdateCreatorBody = await req.json();

    const allowedFields: (keyof UpdateCreatorBody)[] = [
      "full_name",
      "phone",
      "location",
      "bio",
      "shop_name",
      "shop_description",
      "profile_picture",
      "years_of_experience",
      "verification_status",
      "verification_note",
      "is_verified",
      "is_active",
    ];

    const updates: Partial<UpdateCreatorBody> & {
      verified_at?: string | null;
      verified_by?: string | null;
    } = {};

    for (const field of allowedFields) {
      if (field in body) {
        (updates as Record<string, unknown>)[field] = body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return errorResponse("No valid fields provided to update", 400);
    }

    if (
      "years_of_experience" in updates &&
      Number(updates.years_of_experience) < 0
    ) {
      return errorResponse("years_of_experience must be >= 0", 400);
    }

    if (updates.verification_status === "approved") {
      updates.is_verified = true;
      updates.verified_at = new Date().toISOString();
      updates.verified_by = user!.id;
    }

    if (updates.verification_status === "rejected") {
      updates.is_verified = false;
      updates.verified_at = null;
      updates.verified_by = null;
    }

    const { data: creator, error } = await supabaseAdmin
      .from("sellers")
      .update(updates)
      .eq("id", id)
      .select(
        "id, user_id, full_name, phone, location, shop_name, verification_status, is_verified, is_active, updated_at",
      )
      .single();

    if (error || !creator) return errorResponse("Creator not found", 404);

    return successResponse({
      message: "Creator updated successfully",
      creator,
    });
  } catch (err) {
    console.error("PATCH /api/admin/creators/[id] internal error:", err);
    return errorResponse("Internal server error", 500);
  }
}

// DELETE /api/admin/creators/[id]
// Soft-deletes a creator profile and deactivates the linked user.
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { response } = await requireRole(req, [
      "admin",
      "agent",
      "seller",
      "buyer",
      "guest",
    ]);
    if (response) return response;

    const { id } = await params;

    const { data: existingCreator, error: fetchError } = await supabaseAdmin
      .from("sellers")
      .select("id, user_id")
      .eq("id", id)
      .single();

    if (fetchError || !existingCreator) {
      return errorResponse("Creator not found", 404);
    }

    const { error: creatorError } = await supabaseAdmin
      .from("sellers")
      .update({ is_active: false })
      .eq("id", id);

    if (creatorError) {
      console.error("DELETE creator seller update error:", creatorError);
      return errorResponse("Failed to deactivate creator", 500);
    }

    if (existingCreator.user_id) {
      await supabaseAdmin
        .from("users")
        .update({ is_active: false })
        .eq("id", existingCreator.user_id);
    }

    return successResponse({ message: "Creator deactivated successfully" });
  } catch (err) {
    console.error("DELETE /api/admin/creators/[id] internal error:", err);
    return errorResponse("Internal server error", 500);
  }
}
