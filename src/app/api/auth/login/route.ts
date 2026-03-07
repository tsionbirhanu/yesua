import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { successResponse, errorResponse } from "@/lib/utils/response";
import type { LoginRequest } from "@/types";

export async function POST(req: NextRequest) {
  try {
    const body: LoginRequest = await req.json();
    const { email, password } = body;

    // ── Validate required fields ──
    if (!email || !password) {
      return errorResponse("Email and password are required", 400);
    }

    // ── Step 1: Sign in with Supabase Auth ──
    const { data: authData, error: authError } =
      await supabaseAdmin.auth.signInWithPassword({ email, password });

    if (authError || !authData.user) {
      return errorResponse("Invalid email or password", 401);
    }

    // ── Step 2: Fetch user profile from our users table ──
    const { data: userProfile, error: profileError } = await supabaseAdmin
      .from("users")
      .select("id, email, full_name, phone, role, is_active, created_at")
      .eq("id", authData.user.id)
      .single();

    if (profileError || !userProfile) {
      return errorResponse("User profile not found", 404);
    }

    if (!userProfile.is_active) {
      return errorResponse("Your account has been deactivated", 403);
    }

    // ── Step 3: Fetch role-specific profile ──
    let roleProfile = null;

    if (userProfile.role === "seller") {
      const { data } = await supabaseAdmin
        .from("sellers")
        .select("id, shop_name, location, is_verified, profile_picture")
        .eq("user_id", authData.user.id)
        .single();
      roleProfile = data;
    }

    if (userProfile.role === "agent") {
      const { data } = await supabaseAdmin
        .from("agents")
        .select("id, location, commission_rate, is_verified, profile_picture")
        .eq("user_id", authData.user.id)
        .single();
      roleProfile = data;
    }

    // ── Step 4: Return user + session + token ──
    return successResponse({
      message: "Login successful",
      access_token: authData.session.access_token,
      refresh_token: authData.session.refresh_token,
      expires_at: authData.session.expires_at,
      user: {
        ...userProfile,
        profile: roleProfile,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    return errorResponse("Internal server error", 500);
  }
}
