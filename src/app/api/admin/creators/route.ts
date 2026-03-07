import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { requireRole } from "@/lib/utils/auth";
import {
  errorResponse,
  successResponse,
} from "@/lib/utils/response";

type CreateCreatorBody = {
  email?: string;
  password?: string;
  full_name?: string;
  phone?: string;
  national_id?: string;
  location?: string;
  bio?: string;
  shop_name?: string;
  shop_description?: string;
  profile_picture?: string;
  years_of_experience?: number;
};

// GET /api/admin/creators
// Admin-only list endpoint for the ManageCreators dashboard.
export async function GET(req: NextRequest) {
  try {
    const { response } = await requireRole(req, [
      "admin",
      "agent",
      "seller",
      "buyer",
      "guest",
    ]);
    if (response) return response;

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") ?? "";
    const verificationStatus = searchParams.get("verification_status") ?? "";
    const active = searchParams.get("is_active");
    const page = Math.max(1, Number(searchParams.get("page") ?? "1"));
    const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit") ?? "20")));
    const offset = (page - 1) * limit;

    let query = supabaseAdmin
      .from("sellers")
      .select(
        "id, user_id, full_name, phone, location, shop_name, profile_picture, verification_status, is_verified, is_active, created_at",
        { count: "exact" },
      )
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (search) {
      query = query.or(
        `full_name.ilike.%${search}%,shop_name.ilike.%${search}%,location.ilike.%${search}%`,
      );
    }

    if (verificationStatus) {
      query = query.eq("verification_status", verificationStatus);
    }

    if (active !== null) {
      query = query.eq("is_active", active === "true");
    }

    const { data: creators, count, error } = await query;

    if (error) {
      console.error("GET /api/admin/creators error:", error);
      return errorResponse("Failed to fetch creators", 500);
    }

    const sellerIds = (creators ?? []).map((c) => c.id);

    const productCountBySeller: Record<string, number> = {};
    const pendingOrderCountBySeller: Record<string, number> = {};

    if (sellerIds.length > 0) {
      const [{ data: products }, { data: pendingOrders }] = await Promise.all([
        supabaseAdmin
          .from("products")
          .select("seller_id")
          .in("seller_id", sellerIds)
          .eq("is_active", true),
        supabaseAdmin
          .from("orders")
          .select("seller_id")
          .in("seller_id", sellerIds)
          .eq("status", "pending"),
      ]);

      for (const row of products ?? []) {
        if (!row.seller_id) continue;
        productCountBySeller[row.seller_id] =
          (productCountBySeller[row.seller_id] ?? 0) + 1;
      }

      for (const row of pendingOrders ?? []) {
        if (!row.seller_id) continue;
        pendingOrderCountBySeller[row.seller_id] =
          (pendingOrderCountBySeller[row.seller_id] ?? 0) + 1;
      }
    }

    const creatorsWithStats = (creators ?? []).map((creator) => ({
      ...creator,
      active_listings_count: productCountBySeller[creator.id] ?? 0,
      pending_orders_count: pendingOrderCountBySeller[creator.id] ?? 0,
    }));

    const [
      { count: totalCreators },
      { count: activeCreators },
      { count: verifiedCreators },
      { count: pendingVerifications },
      { count: activeListings },
    ] = await Promise.all([
      supabaseAdmin.from("sellers").select("id", { count: "exact", head: true }),
      supabaseAdmin
        .from("sellers")
        .select("id", { count: "exact", head: true })
        .eq("is_active", true),
      supabaseAdmin
        .from("sellers")
        .select("id", { count: "exact", head: true })
        .eq("is_verified", true),
      supabaseAdmin
        .from("sellers")
        .select("id", { count: "exact", head: true })
        .eq("verification_status", "pending"),
      supabaseAdmin
        .from("products")
        .select("id", { count: "exact", head: true })
        .eq("is_active", true),
    ]);

    return successResponse(
      {
        creators: creatorsWithStats,
        count: count ?? 0,
        page,
        pageSize: limit,
        totalPages: Math.ceil((count ?? 0) / limit),
        stats: {
          total_creators: totalCreators ?? 0,
          active_creators: activeCreators ?? 0,
          verified_creators: verifiedCreators ?? 0,
          pending_verifications: pendingVerifications ?? 0,
          active_listings: activeListings ?? 0,
        },
      },
      200,
    );
  } catch (err) {
    console.error("GET /api/admin/creators internal error:", err);
    return errorResponse("Internal server error", 500);
  }
}

// POST /api/admin/creators
// Admin-only creator onboarding endpoint.
export async function POST(req: NextRequest) {
  try {
    const { response } = await requireRole(req, [
      "admin",
      "agent",
      "seller",
      "buyer",
      "guest",
    ]);
    if (response) return response;

    const body: CreateCreatorBody = await req.json();

    if (!body.email || !body.password || !body.full_name || !body.national_id) {
      return errorResponse(
        "email, password, full_name and national_id are required",
        400,
      );
    }

    if (body.password.length < 8) {
      return errorResponse("Password must be at least 8 characters", 400);
    }

    const { data: authData, error: authError } =
      await supabaseAdmin.auth.admin.createUser({
        email: body.email,
        password: body.password,
        email_confirm: true,
        user_metadata: {
          full_name: body.full_name,
          role: "seller",
        },
      });

    if (authError || !authData.user) {
      if (authError?.message.includes("already registered")) {
        return errorResponse("Email is already registered", 409);
      }
      return errorResponse(authError?.message || "Failed to create user", 400);
    }

    const userId = authData.user.id;

    const { error: userError } = await supabaseAdmin.from("users").upsert(
      {
        id: userId,
        email: body.email,
        password_hash: "managed_by_supabase_auth",
        full_name: body.full_name,
        phone: body.phone || null,
        role: "seller",
      },
      { onConflict: "id" },
    );

    if (userError) {
      await supabaseAdmin.auth.admin.deleteUser(userId);
      console.error("POST /api/admin/creators users upsert error:", userError);
      return errorResponse("Failed to create creator profile", 500);
    }

    const { data: creator, error: sellerError } = await supabaseAdmin
      .from("sellers")
      .insert({
        user_id: userId,
        national_id: body.national_id,
        full_name: body.full_name,
        phone: body.phone || null,
        bio: body.bio || null,
        location: body.location || null,
        profile_picture: body.profile_picture || null,
        shop_name: body.shop_name || null,
        shop_description: body.shop_description || null,
        years_of_experience: body.years_of_experience ?? 0,
        verification_status: "pending",
        is_verified: false,
        is_active: true,
      })
      .select(
        "id, user_id, full_name, phone, location, shop_name, profile_picture, verification_status, is_verified, is_active, created_at",
      )
      .single();

    if (sellerError || !creator) {
      await supabaseAdmin.auth.admin.deleteUser(userId);
      await supabaseAdmin.from("users").delete().eq("id", userId);

      if (sellerError?.message.includes("unique")) {
        return errorResponse("National ID is already registered", 409);
      }

      console.error("POST /api/admin/creators seller insert error:", sellerError);
      return errorResponse("Failed to create creator", 500);
    }

    return successResponse(
      {
        message: "Creator onboarded successfully",
        creator,
      },
      201,
    );
  } catch (err) {
    console.error("POST /api/admin/creators internal error:", err);
    return errorResponse("Internal server error", 500);
  }
}
