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
          "id, bio, location, operating_area, city, commission_rate, total_earnings, is_verified, profile_picture",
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

export async function PATCH(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return errorResponse("Unauthorized", 401);
    }
    const token = authHeader.replace("Bearer ", "").trim();
    const {
      data: { user },
      error: authError,
    } = await supabaseAdmin.auth.getUser(token);
    if (authError || !user) return errorResponse("Unauthorized", 401);

    const { data: userProfile } = await supabaseAdmin
      .from("users")
      .select("id, role, is_active")
      .eq("id", user.id)
      .single();

    if (!userProfile?.is_active) return errorResponse("Forbidden", 403);

    const body = (await req.json()) as {
      full_name?: string;
      phone?: string;
      // seller-specific
      shop_name?: string;
      bio?: string;
      location?: string;
      // agent-specific
      operating_area?: string;
    };

    // Update base user fields
    const userUpdate: Record<string, string> = {};
    if (body.full_name) userUpdate.full_name = body.full_name;
    if (body.phone !== undefined) userUpdate.phone = body.phone;

    if (Object.keys(userUpdate).length > 0) {
      await supabaseAdmin.from("users").update(userUpdate).eq("id", user.id);
    }

    // Update role-specific profile
    if (userProfile.role === "seller") {
      const sellerUpdate: Record<string, string> = {};
      if (body.shop_name) sellerUpdate.shop_name = body.shop_name;
      if (body.bio !== undefined) sellerUpdate.bio = body.bio;
      if (body.location !== undefined) sellerUpdate.location = body.location;
      if (Object.keys(sellerUpdate).length > 0) {
        await supabaseAdmin
          .from("sellers")
          .update(sellerUpdate)
          .eq("user_id", user.id);
      }
    }

    if (userProfile.role === "agent") {
      const agentUpdate: Record<string, string> = {};
      if (body.bio !== undefined) agentUpdate.bio = body.bio;
      if (body.location !== undefined) agentUpdate.location = body.location;
      if (body.operating_area !== undefined)
        agentUpdate.operating_area = body.operating_area;
      if (Object.keys(agentUpdate).length > 0) {
        await supabaseAdmin
          .from("agents")
          .update(agentUpdate)
          .eq("user_id", user.id);
      }
    }

    return successResponse({ message: "Profile updated successfully" });
  } catch (err) {
    console.error("PATCH /api/auth/me error:", err);
    return errorResponse("Internal server error", 500);
  }
}
