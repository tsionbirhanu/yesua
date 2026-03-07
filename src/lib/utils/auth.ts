import { supabaseAdmin } from "@/lib/supabase/admin";
import { errorResponse } from "./response";
import type { UserRole } from "@/types";
import { NextRequest } from "next/server";

/**
 * Server-side helper to get the authenticated user from the request header.
 */
export async function getAuthenticatedUser(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return { user: null, error: "Unauthorized" };
  }

  const token = authHeader.replace("Bearer ", "").trim();
  const {
    data: { user },
    error,
  } = await supabaseAdmin.auth.getUser(token);

  if (error || !user) return { user: null, error: "Unauthorized" };
  return { user, error: null };
}

/**
 * Server-side helper to require a specific role.
 */
export async function requireRole(req: NextRequest, allowedRoles: UserRole[]) {
  const authHeader = req.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return { user: null, response: errorResponse("Unauthorized", 401) };
  }

  const token = authHeader.replace("Bearer ", "").trim();
  const {
    data: { user },
    error,
  } = await supabaseAdmin.auth.getUser(token);

  if (error || !user) {
    return { user: null, response: errorResponse("Unauthorized", 401) };
  }

  const { data: userData } = await supabaseAdmin
    .from("users")
    .select("role, is_active")
    .eq("id", user.id)
    .single();

  if (!userData || !allowedRoles.includes(userData.role as UserRole)) {
    return { user: null, response: errorResponse("Forbidden", 403) };
  }

  if (!userData.is_active) {
    return {
      user: null,
      response: errorResponse("Account is deactivated", 403),
    };
  }

  return { user: { ...user, role: userData.role }, response: null };
}
