import { NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { successResponse, errorResponse } from "@/lib/utils/response";

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signOut();
    if (error) return errorResponse("Failed to logout", 400);
    return successResponse({ message: "Logged out successfully" });
  } catch (err) {
    console.error("Logout error:", err);
    return errorResponse("Internal server error", 500);
  }
}
