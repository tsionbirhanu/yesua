import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { requireRole } from "@/lib/utils/auth";
import { errorResponse, successResponse } from "@/lib/utils/response";

// GET /api/admin/users — admin only, returns all users with optional role/search filters
export async function GET(req: NextRequest) {
  try {
    const { response } = await requireRole(req, ["admin"]);
    if (response) return response;

    const { searchParams } = new URL(req.url);
    const role = searchParams.get("role") ?? "";
    const search = searchParams.get("search") ?? "";
    const page = Math.max(1, Number(searchParams.get("page") ?? "1"));
    const limit = Math.min(
      100,
      Math.max(1, Number(searchParams.get("limit") ?? "20")),
    );
    const offset = (page - 1) * limit;

    let query = supabaseAdmin
      .from("users")
      .select("id, full_name, email, phone, role, is_active, created_at", {
        count: "exact",
      })
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (role) {
      query = query.eq("role", role);
    }

    if (search) {
      query = query.or(`full_name.ilike.%${search}%,email.ilike.%${search}%`);
    }

    const { data, error, count } = await query;
    if (error) return errorResponse(error.message, 500);

    const totalPages = Math.ceil((count ?? 0) / limit);
    return successResponse(data, { count, page, pageSize: limit, totalPages });
  } catch (err: any) {
    return errorResponse(err.message ?? "Internal server error", 500);
  }
}
