"use client";

import React, { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Camera, Loader2 } from "lucide-react";

type ProductForm = {
  name: string;
  description: string;
  category: string;
  price: number;
  image_url: string;
};

const NewCreatorProfile = () => {
  const router = useRouter();

  const [form, setForm] = useState<ProductForm>({
    name: "",
    description: "",
    category: "",
    price: 0,
    image_url: "",
  });

  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const previewUrl = useMemo(() => form.image_url || "", [form.image_url]);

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
        throw new Error(data?.error || "Failed to upload image");
      }

      const uploadedUrl = data?.data?.url as string;
      setForm((prev) => ({ ...prev, image_url: uploadedUrl }));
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
      setError("Please log in first.");
      return;
    }

    setSubmitting(true);

    try {
      let photoUrl = form.image_url || "";
      if (photoFile && !photoUrl) {
        photoUrl = await uploadPhoto();
      }

      const payload = {
        name: form.name,
        description: form.description,
        category: form.category,
        price: Number(form.price),
        quantity: 1,
        images: photoUrl ? [photoUrl] : [],
      };

      const res = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data?.success) {
        throw new Error(data?.error || "Failed to post product");
      }

      setSuccess("Product posted successfully. Redirecting to buyer page...");
      setTimeout(() => {
        router.push("/buyer");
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
          <ArrowLeft size={16} /> Back
        </Link>

        <div className="mt-5 bg-white rounded-4xl p-6 md:p-10 border border-gray-100 shadow-sm">
          <h1 className="text-3xl font-serif font-bold text-[#2D333D]">
            Post Product
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Add photo, description, category, and money to publish your product.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Product Name</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                className="w-full p-3 border border-gray-200 rounded-xl"
                placeholder="e.g. Handmade Basket"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Category</label>
              <input
                required
                value={form.category}
                onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                className="w-full p-3 border border-gray-200 rounded-xl"
                placeholder="Textiles, Jewelry, Food..."
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Money (Price)</label>
              <input
                required
                type="number"
                value={form.price}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, price: Number(e.target.value || 0) }))
                }
                className="w-full p-3 border border-gray-200 rounded-xl"
                placeholder="0"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-semibold text-gray-700">Description</label>
              <textarea
                rows={4}
                required
                value={form.description}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, description: e.target.value }))
                }
                className="w-full p-3 border border-gray-200 rounded-xl resize-none"
                placeholder="Describe the product..."
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-semibold text-gray-700">Product Photo</label>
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
                        setForm((prev) => ({ ...prev, image_url: "" }));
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
                      {uploadingPhoto ? (
                        <Loader2 className="animate-spin" size={16} />
                      ) : null}
                      {uploadingPhoto ? "Uploading..." : "Upload Now"}
                    </button>
                  ) : null}
                </div>

                {previewUrl ? (
                  <div className="mt-4">
                    <img
                      src={previewUrl}
                      alt="Product preview"
                      className="w-28 h-28 rounded-xl object-cover border border-gray-200"
                    />
                  </div>
                ) : (
                  <p className="text-xs text-gray-500 mt-3">
                    Choose image and upload. The URL will be saved with the product.
                  </p>
                )}
              </div>
            </div>

            {error ? (
              <p className="md:col-span-2 text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                {error}
              </p>
            ) : null}

            {success ? (
              <p className="md:col-span-2 text-sm text-green-700 bg-green-50 px-3 py-2 rounded-lg">
                {success}
              </p>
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
                {submitting ? "Posting..." : "Post & Redirect to Buyer"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewCreatorProfile;
