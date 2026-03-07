import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { requireRole } from "@/lib/utils/auth";
import {
  successResponse,
  errorResponse,
  paginatedResponse,
} from "@/lib/utils/response";

// ─────────────────────────────────────────────
// GET /api/products  — public, paginated, filtered
// ─────────────────────────────────────────────
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    const search = searchParams.get("search") ?? "";
    const category = searchParams.get("category") ?? "";
    const seller_id = searchParams.get("seller_id") ?? "";
    const agent_id = searchParams.get("agent_id") ?? "";
    const min_price = searchParams.get("min_price");
    const max_price = searchParams.get("max_price");
    const is_featured = searchParams.get("is_featured");
    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
    const limit = Math.min(
      50,
      Math.max(1, parseInt(searchParams.get("limit") ?? "20", 10)),
    );
    const offset = (page - 1) * limit;

    let query = supabaseAdmin
      .from("products")
      .select(
        "id, name, description, price, quantity, category, images, is_featured, views_count, average_rating, review_count, seller_id, agent_id, created_at",
        { count: "exact" },
      )
      .eq("is_active", true)
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (search) {
      // Use ilike across name and description (works without FTS setup)
      query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
    }

    if (category) query = query.eq("category", category);
    if (seller_id) query = query.eq("seller_id", seller_id);
    if (agent_id) query = query.eq("agent_id", agent_id);
    if (min_price !== null) query = query.gte("price", parseFloat(min_price!));
    if (max_price !== null) query = query.lte("price", parseFloat(max_price!));
    if (is_featured !== null)
      query = query.eq("is_featured", is_featured === "true");

    const { data, error, count } = await query;

    if (error) return errorResponse("Failed to fetch products", 500);

    return paginatedResponse(data ?? [], count ?? 0, page, limit);
  } catch (err) {
    console.error("GET /api/products error:", err);
    return errorResponse("Internal server error", 500);
  }
}

// ─────────────────────────────────────────────
// POST /api/products  — seller or agent only
// ─────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const { user, response } = await requireRole(req, ["seller", "agent"]);
    if (response) return response;

    const body = await req.json();
    const {
      name,
      description,
      price,
      quantity,
      category,
      images,
      is_featured,
      agent_id,
    } = body;

    // ── Validation ──
    if (!name || !description || !category) {
      return errorResponse("name, description and category are required", 400);
    }
    if (price === undefined || price === null || Number(price) < 0) {
      return errorResponse("price must be a number >= 0", 400);
    }
    if (quantity !== undefined && quantity !== null && Number(quantity) < 0) {
      return errorResponse("quantity must be a number >= 0", 400);
    }

    // ── Resolve seller_id / agent_id from the authenticated user ──
    let resolvedSellerId: string | null = null;
    let resolvedAgentId: string | null = agent_id ?? null;

    if (user!.role === "seller") {
      const { data: sellerRow, error: sellerErr } = await supabaseAdmin
        .from("sellers")
        .select("id")
        .eq("user_id", user!.id)
        .single();

      if (sellerErr || !sellerRow) {
        return errorResponse("Seller profile not found", 404);
      }
      resolvedSellerId = sellerRow.id;
    }

    if (user!.role === "agent") {
      const { data: agentRow, error: agentErr } = await supabaseAdmin
        .from("agents")
        .select("id")
        .eq("user_id", user!.id)
        .single();

      if (agentErr || !agentRow) {
        return errorResponse("Agent profile not found", 404);
      }
      resolvedAgentId = agentRow.id;

      // If seller_id is not provided, automatically use the first linked seller.
      if (body.seller_id) {
        resolvedSellerId = body.seller_id;
      } else {
        const { data: relation } = await supabaseAdmin
          .from("agent_sellers")
          .select("seller_id")
          .eq("agent_id", agentRow.id)
          .order("created_at", { ascending: true })
          .limit(1)
          .maybeSingle();

        if (!relation?.seller_id) {
          return errorResponse(
            "No seller linked to this agent yet. Link a seller first.",
            400,
          );
        }

        resolvedSellerId = relation.seller_id;
      }
    }

    // ── Insert product ──
    const { data: product, error: insertError } = await supabaseAdmin
      .from("products")
      .insert({
        seller_id: resolvedSellerId,
        agent_id: resolvedAgentId,
        name,
        description,
        price: Number(price),
        quantity: Number(quantity ?? 1),
        category,
        images: images ?? [],
        is_featured: is_featured ?? false,
        is_active: true,
      })
      .select()
      .single();

    if (insertError) {
      console.error("Product insert error:", insertError);
      return errorResponse("Failed to create product", 500);
    }

    return successResponse(
      { message: "Product created successfully", product },
      201,
    );
  } catch (err) {
    console.error("POST /api/products error:", err);
    return errorResponse("Internal server error", 500);
  }
}
