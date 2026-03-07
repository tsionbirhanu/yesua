"use client";

import React, { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Camera, Loader2 } from "lucide-react";

type CreateCreatorPayload = {
  email: string;
  password: string;
  full_name: string;
  phone: string;
  national_id: string;
  location: string;
  bio: string;
  shop_name: string;
  shop_description: string;
  years_of_experience: number;
  profile_picture?: string;
};

const NewCreatorProfile = () => {
  const router = useRouter();

  const [form, setForm] = useState<CreateCreatorPayload>({
    email: "",
    password: "",
    full_name: "",
    phone: "",
    national_id: "",
    location: "",
    bio: "",
    shop_name: "",
    shop_description: "",
    years_of_experience: 0,
    profile_picture: "",
  });

  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const previewUrl = useMemo(() => {
    if (form.profile_picture) return form.profile_picture;
    return "";
  }, [form.profile_picture]);

  const token =
    typeof window !== "undefined" ? localStorage.getItem("access_token") : null;

  const uploadPhoto = async () => {
    if (!photoFile) return "";

    setUploadingPhoto(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", photoFile);

      const res = await fetch("/api/upload/profile-picture", {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        body: formData,
      });

      const data = await res.json();

      if (!res.ok || !data?.success) {
        throw new Error(data?.error || "Failed to upload profile picture");
      }

      const uploadedUrl = data?.data?.url as string;
      setForm((prev) => ({ ...prev, profile_picture: uploadedUrl }));
      return uploadedUrl;
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!token) {
      setError("Please log in as admin first.");
      return;
    }

    setSubmitting(true);

    try {
      let photoUrl = form.profile_picture || "";
      if (photoFile && !photoUrl) {
        photoUrl = await uploadPhoto();
      }

      const payload: CreateCreatorPayload = {
        ...form,
        years_of_experience: Number(form.years_of_experience || 0),
        profile_picture: photoUrl || undefined,
      };

      const res = await fetch("/api/admin/creators", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data?.success) {
        throw new Error(data?.error || "Failed to create creator profile");
      }

      setSuccess("Creator profile created successfully.");
      setTimeout(() => {
        router.push("/ManageCreators/seller-dashboard");
      }, 700);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDF8F3] p-4 md:p-8">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/ManageCreators"
          className="inline-flex items-center gap-2 text-[#5C2D18] font-semibold hover:opacity-80 transition-opacity"
        >
          <ArrowLeft size={16} /> Back to Manage Creators
        </Link>

        <div className="mt-5 bg-white rounded-4xl p-6 md:p-10 border border-gray-100 shadow-sm">
          <h1 className="text-3xl font-serif font-bold text-[#2D333D]">
            New Creator Profile
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Upload a profile photo and save creator information to your database.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Full Name</label>
              <input
                required
                value={form.full_name}
                onChange={(e) => setForm((prev) => ({ ...prev, full_name: e.target.value }))}
                className="w-full p-3 border border-gray-200 rounded-xl"
                placeholder="e.g. Elena Rose"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Email</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                className="w-full p-3 border border-gray-200 rounded-xl"
                placeholder="creator@example.com"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Password</label>
              <input
                required
                type="password"
                minLength={8}
                value={form.password}
                onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
                className="w-full p-3 border border-gray-200 rounded-xl"
                placeholder="Minimum 8 characters"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">National ID</label>
              <input
                required
                value={form.national_id}
                onChange={(e) => setForm((prev) => ({ ...prev, national_id: e.target.value }))}
                className="w-full p-3 border border-gray-200 rounded-xl"
                placeholder="ETH-123456"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Phone</label>
              <input
                value={form.phone}
                onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                className="w-full p-3 border border-gray-200 rounded-xl"
                placeholder="+251..."
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Location</label>
              <input
                value={form.location}
                onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))}
                className="w-full p-3 border border-gray-200 rounded-xl"
                placeholder="District/City"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Shop Name</label>
              <input
                value={form.shop_name}
                onChange={(e) => setForm((prev) => ({ ...prev, shop_name: e.target.value }))}
                className="w-full p-3 border border-gray-200 rounded-xl"
                placeholder="Elena Crafts"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Years of Experience</label>
              <input
                type="number"
                min={0}
                value={form.years_of_experience}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, years_of_experience: Number(e.target.value || 0) }))
                }
                className="w-full p-3 border border-gray-200 rounded-xl"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-semibold text-gray-700">Bio</label>
              <textarea
                rows={3}
                value={form.bio}
                onChange={(e) => setForm((prev) => ({ ...prev, bio: e.target.value }))}
                className="w-full p-3 border border-gray-200 rounded-xl resize-none"
                placeholder="Short creator bio"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-semibold text-gray-700">Shop Description</label>
              <textarea
                rows={3}
                value={form.shop_description}
                onChange={(e) => setForm((prev) => ({ ...prev, shop_description: e.target.value }))}
                className="w-full p-3 border border-gray-200 rounded-xl resize-none"
                placeholder="What does this creator sell?"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-semibold text-gray-700">Profile Photo</label>
              <div className="border-2 border-dashed border-orange-200 rounded-2xl p-6 bg-orange-50/30">
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <label className="inline-flex w-fit items-center gap-2 px-4 py-2 bg-[#5C2D18] text-white rounded-xl cursor-pointer hover:bg-[#4a2413] transition-colors">
                    <Camera size={16} /> Choose Photo
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/jpg,image/webp"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0] ?? null;
                        setPhotoFile(file);
                        setForm((prev) => ({ ...prev, profile_picture: "" }));
                      }}
                    />
                  </label>

                  {photoFile ? (
                    <button
                      type="button"
                      onClick={uploadPhoto}
                      disabled={uploadingPhoto}
                      className="inline-flex w-fit items-center gap-2 px-4 py-2 border border-[#5C2D18] text-[#5C2D18] rounded-xl disabled:opacity-60"
                    >
                      {uploadingPhoto ? <Loader2 className="animate-spin" size={16} /> : null}
                      {uploadingPhoto ? "Uploading..." : "Upload Now"}
                    </button>
                  ) : null}
                </div>

                {previewUrl ? (
                  <div className="mt-4">
                    <img
                      src={previewUrl}
                      alt="Creator profile preview"
                      className="w-24 h-24 rounded-full object-cover border border-gray-200"
                    />
                  </div>
                ) : (
                  <p className="text-xs text-gray-500 mt-3">
                    Choose image then click Upload Now. URL will be saved in database.
                  </p>
                )}
              </div>
            </div>

            {error ? (
              <p className="md:col-span-2 text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>
            ) : null}

            {success ? (
              <p className="md:col-span-2 text-sm text-green-700 bg-green-50 px-3 py-2 rounded-lg">{success}</p>
            ) : null}

            <div className="md:col-span-2 flex justify-end gap-3">
              <Link
                href="/ManageCreators"
                className="px-5 py-3 text-gray-600 font-semibold hover:text-gray-800"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#5C2D18] text-white rounded-xl font-bold disabled:opacity-60"
              >
                {submitting ? <Loader2 className="animate-spin" size={16} /> : null}
                {submitting ? "Saving..." : "Save Creator Profile"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewCreatorProfile;
