import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { successResponse, errorResponse } from "@/lib/utils/response";

export async function GET(req: NextRequest) {
  try {
    // ── Read Bearer token from Authorization header ──
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return errorResponse("Unauthorized", 401);
    }

    const token = authHeader.replace("Bearer ", "").trim();

    // ── Verify token with Supabase Auth ──
    const {
      data: { user },
      error: authError,
    } = await supabaseAdmin.auth.getUser(token);

    if (authError || !user) {
      return errorResponse("Unauthorized", 401);
    }

    // ── Fetch user profile ──
    const { data: userProfile, error: profileError } = await supabaseAdmin
      .from("users")
      .select("id, email, full_name, phone, role, is_active, created_at")
      .eq("id", user.id)
      .single();

    if (profileError || !userProfile) {
      return errorResponse("User profile not found", 404);
    }

    if (!userProfile.is_active) {
      return errorResponse("Account is deactivated", 403);
    }

    // ── Fetch role-specific profile ──
    let roleProfile = null;

    if (userProfile.role === "seller") {
      const { data } = await supabaseAdmin
        .from("sellers")
        .select(
          "id, shop_name, bio, location, is_verified, profile_picture, national_id",
        )
        .eq("user_id", user.id)
        .single();
      roleProfile = data;
    }

    if (userProfile.role === "agent") {
      const { data } = await supabaseAdmin
        .from("agents")
        .select(
          "id, bio, location, commission_rate, total_earnings, is_verified, profile_picture",
        )
        .eq("user_id", user.id)
        .single();
      roleProfile = data;
    }

    return successResponse({
      ...userProfile,
      profile: roleProfile,
    });
  } catch (err) {
    console.error("Me error:", err);
    return errorResponse("Internal server error", 500);
  }
}
