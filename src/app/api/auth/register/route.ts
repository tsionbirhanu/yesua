import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { successResponse, errorResponse } from "@/lib/utils/response";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      email,
      password,
      full_name,
      phone,
      role,
      national_id,
      national_id_image,
      profile_picture,
      location,
      shop_name,
      bio,
      years_of_experience,
      city,
      operating_area,
    } = body;

    // ── Validate required fields ──
    if (!email || !password || !full_name || !role) {
      return errorResponse(
        "Email, password, full name and role are required",
        400,
      );
    }

    if (!["buyer", "seller", "agent"].includes(role)) {
      return errorResponse("Role must be buyer, seller or agent", 400);
    }

    if (password.length < 8) {
      return errorResponse("Password must be at least 8 characters", 400);
    }

    // ── Step 1: Create Supabase Auth user ──
    const { data: authData, error: authError } =
      await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: { full_name, role },
      });

    if (authError || !authData.user) {
      if (authError?.message.includes("already registered")) {
        return errorResponse("Email is already registered", 409);
      }
      return errorResponse(
        authError?.message || "Failed to create account",
        400,
      );
    }

    const userId = authData.user.id;

    // ── Step 2: Upsert into users table ──
    // We use upsert (not insert) because some Supabase projects have a
    // handle_new_user trigger that already inserted a partial row on
    // auth.users creation — upsert merges our full data on conflict.
    const { error: userError } = await supabaseAdmin.from("users").upsert(
      {
        id: userId,
        email,
        password_hash: "managed_by_supabase_auth",
        full_name,
        phone: phone || null,
        role,
      },
      { onConflict: "id" },
    );

    if (userError) {
      await supabaseAdmin.auth.admin.deleteUser(userId);
      console.error("users upsert error:", userError);
      return errorResponse(
        `Failed to create user profile: ${userError.message}`,
        500,
      );
    }

    // ── Step 3: Buyer registration is complete here ──
    if (role === "buyer") {
      return successResponse(
        {
          message: "Account created successfully",
          user: { id: userId, email, full_name, role },
        },
        201,
      );
    }

    // ── Step 4: Seller registration ──
    if (role === "seller") {
      const { error: sellerError } = await supabaseAdmin
        .from("sellers")
        .insert({
          user_id: userId,
          national_id: national_id || null,
          full_name,
          phone: phone || null,
          location: location || null,
          shop_name: shop_name || null,
          bio: bio || null,
          profile_picture: profile_picture || null,
          is_verified: true,
          is_active: true,
        });

      if (sellerError) {
        await supabaseAdmin.auth.admin.deleteUser(userId);
        await supabaseAdmin.from("users").delete().eq("id", userId);
        if (sellerError.message.includes("unique")) {
          return errorResponse("National ID is already registered", 409);
        }
        return errorResponse("Failed to create seller profile", 500);
      }
    }

    // ── Step 5: Agent registration ──
    if (role === "agent") {
      const { error: agentError } = await supabaseAdmin.from("agents").insert({
        user_id: userId,
        national_id: national_id || null,
        full_name,
        phone: phone || null,
        profile_picture: profile_picture || null,
        location: location || null,
        bio: bio || null,
        commission_rate: 0.1,
        is_verified: true,
        is_active: true,
      });

      if (agentError) {
        await supabaseAdmin.auth.admin.deleteUser(userId);
        await supabaseAdmin.from("users").delete().eq("id", userId);
        if (agentError.message.includes("unique")) {
          return errorResponse("National ID is already registered", 409);
        }
        return errorResponse("Failed to create agent profile", 500);
      }
    }

    return successResponse(
      {
        message: "Account created successfully",
        user: { id: userId, email, full_name, role },
      },
      201,
    );
  } catch (err) {
    console.error("Register error:", err);
    return errorResponse("Internal server error", 500);
  }
}
