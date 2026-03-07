import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { requireRole } from "@/lib/utils/auth";
import { successResponse, errorResponse } from "@/lib/utils/response";

// PATCH: Admin approves or rejects a verification application
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { user, response } = await requireRole(req, ["admin"]);
  if (response) return response;

  const { id } = await params;
  const body = await req.json();
  const { action, admin_note } = body;

  if (!action || !["approve", "reject"].includes(action)) {
    return errorResponse("Action must be approve or reject", 400);
  }

  // ── Fetch the application ──
  const { data: application, error: appError } = await supabaseAdmin
    .from("verification_applications")
    .select("*")
    .eq("id", id)
    .single();

  if (appError || !application) {
    return errorResponse("Application not found", 404);
  }

  if (application.status !== "pending") {
    return errorResponse("Application has already been reviewed", 400);
  }

  const newStatus = action === "approve" ? "approved" : "rejected";
  const isApproved = action === "approve";

  // ── Update the verification application ──
  await supabaseAdmin
    .from("verification_applications")
    .update({
      status: newStatus,
      admin_note: admin_note || null,
      reviewed_by: user!.id,
      reviewed_at: new Date().toISOString(),
    })
    .eq("id", id);

  // ── Update seller or agent profile ──
  const table = application.applicant_type === "seller" ? "sellers" : "agents";

  await supabaseAdmin
    .from(table)
    .update({
      is_verified: isApproved,
      verification_status: newStatus,
      verification_note: admin_note || null,
      verified_at: isApproved ? new Date().toISOString() : null,
      verified_by: isApproved ? user!.id : null,
    })
    .eq("user_id", application.applicant_id);

  // ── Notify the applicant ──
  await supabaseAdmin.from("notifications").insert({
    user_id: application.applicant_id,
    title: isApproved ? "Account Verified!" : "Verification Rejected",
    body: isApproved
      ? "Congratulations! Your account has been verified. You can now start selling."
      : `Your verification was rejected. ${admin_note || "Please contact support."}`,
    type: "system",
    reference_id: application.id,
    reference_type: "verification",
  });

  return successResponse({
    message: `Application ${newStatus} successfully`,
    application_id: id,
    status: newStatus,
  });
}
