import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getAuthenticatedUser } from "@/lib/utils/auth";
import { successResponse, errorResponse } from "@/lib/utils/response";
import { randomUUID } from "crypto";

export async function POST(req: NextRequest) {
  try {
    // ── Auth is optional: use user id if logged in, temp id if not ──
    const { user } = await getAuthenticatedUser(req);
    const uploadFolder = user ? user.id : `temp-${randomUUID()}`;

    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) return errorResponse("No file provided", 400);

    const allowedTypes = ["image/jpeg", "image/png", "image/jpg", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      return errorResponse("Only JPEG, PNG and WebP images are allowed", 400);
    }

    const maxSize = 3 * 1024 * 1024; // 3MB
    if (file.size > maxSize) {
      return errorResponse("File size must be less than 3MB", 400);
    }

    const fileExt = file.name.split(".").pop();
    const fileName = `${uploadFolder}/profile-${Date.now()}.${fileExt}`;
    const arrayBuffer = await file.arrayBuffer();
    const buffer = new Uint8Array(arrayBuffer);

    const { data, error: uploadError } = await supabaseAdmin.storage
      .from("profile-pictures")
      .upload(fileName, buffer, {
        contentType: file.type,
        upsert: true,
      });

    if (uploadError) {
      return errorResponse("Failed to upload file", 500);
    }

    const { data: publicUrl } = supabaseAdmin.storage
      .from("profile-pictures")
      .getPublicUrl(data.path);

    return successResponse(
      {
        message: "Profile picture uploaded successfully",
        url: publicUrl.publicUrl,
        path: data.path,
      },
      201,
    );
  } catch (err) {
    console.error("Upload error:", err);
    return errorResponse("Internal server error", 500);
  }
}
