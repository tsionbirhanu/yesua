import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { requireRole } from "@/lib/utils/auth";
import { successResponse, errorResponse } from "@/lib/utils/response";

// GET: Admin fetches all pending verification applications
export async function GET(req: NextRequest) {
  const { user, response } = await requireRole(req, ["admin"]);
  if (response) return response;

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status") || "pending";
  const type = searchParams.get("type");

  let query = supabaseAdmin
    .from("verification_applications")
    .select("*")
    .eq("status", status)
    .order("created_at", { ascending: false });

  if (type) query = query.eq("applicant_type", type);

  const { data, error } = await query;

  if (error) return errorResponse("Failed to fetch applications", 500);
  return successResponse(data);
}
