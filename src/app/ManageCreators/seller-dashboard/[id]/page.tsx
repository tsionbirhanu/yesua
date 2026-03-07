"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

type CreatorDetail = {
  id: string;
  full_name: string;
  phone: string | null;
  location: string | null;
  bio: string | null;
  shop_name: string | null;
  shop_description: string | null;
  profile_picture: string | null;
  verification_status: string | null;
  is_active: boolean | null;
  active_listings_count: number;
  pending_orders_count: number;
  recent_orders: {
    id: string;
    status: string | null;
    total_amount: number;
    created_at: string | null;
  }[];
};

export default function SellerDetailDashboardPage() {
  const params = useParams<{ id: string }>();
  const sellerId = params?.id;

  const [creator, setCreator] = useState<CreatorDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      if (!sellerId) {
        setError("Seller id is missing.");
        setLoading(false);
        return;
      }

      const token = localStorage.getItem("access_token");
      if (!token) {
        setError("Please login as admin first.");
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`/api/admin/creators/${sellerId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const payload = await res.json();
        if (!res.ok || !payload?.success) {
          throw new Error(payload?.error || "Failed to load seller dashboard");
        }

        setCreator(payload.data as CreatorDetail);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Something went wrong";
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [sellerId]);

  return (
    <div className="min-h-screen bg-[#FDF8F3] p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/ManageCreators/seller-dashboard"
            className="text-sm font-semibold text-[#5C2D18] hover:underline"
          >
            Back to Seller List
          </Link>
          <Link
            href="/ManageCreators"
            className="text-sm font-semibold text-gray-600 hover:underline"
          >
            Manage Creators
          </Link>
        </div>

        {loading ? <p className="text-sm text-gray-500">Loading dashboard...</p> : null}

        {error ? (
          <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>
        ) : null}

        {!loading && !error && creator ? (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-gray-100 p-6">
              <div className="flex flex-col md:flex-row md:items-center gap-5">
                <img
                  src={creator.profile_picture || "/images/img1.png"}
                  alt={creator.full_name}
                  className="w-20 h-20 rounded-full object-cover border border-gray-100"
                />
                <div>
                  <h1 className="text-3xl font-serif font-bold text-[#2D333D]">
                    {creator.full_name}
                  </h1>
                  <p className="text-sm text-gray-500 mt-1">{creator.shop_name || "No shop name"}</p>
                  <p className="text-sm text-gray-500">{creator.location || "No location"}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
                <div className="bg-[#FDEEE7] rounded-2xl p-3">
                  <p className="text-xs text-gray-500">Phone</p>
                  <p className="font-semibold text-[#2D333D]">{creator.phone || "-"}</p>
                </div>
                <div className="bg-[#FDEEE7] rounded-2xl p-3">
                  <p className="text-xs text-gray-500">Verification</p>
                  <p className="font-semibold text-[#2D333D]">{creator.verification_status || "pending"}</p>
                </div>
                <div className="bg-[#FDEEE7] rounded-2xl p-3">
                  <p className="text-xs text-gray-500">Active Listings</p>
                  <p className="font-semibold text-[#2D333D]">{creator.active_listings_count}</p>
                </div>
                <div className="bg-[#FDEEE7] rounded-2xl p-3">
                  <p className="text-xs text-gray-500">Pending Orders</p>
                  <p className="font-semibold text-[#2D333D]">{creator.pending_orders_count}</p>
                </div>
              </div>

              <div className="mt-5">
                <h3 className="text-sm font-bold text-[#2D333D] mb-1">Bio</h3>
                <p className="text-sm text-gray-600">{creator.bio || "No bio provided."}</p>
              </div>

              <div className="mt-4">
                <h3 className="text-sm font-bold text-[#2D333D] mb-1">Shop Description</h3>
                <p className="text-sm text-gray-600">{creator.shop_description || "No description provided."}</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-[#2D333D] mb-3">Recent Orders</h2>
              {creator.recent_orders?.length ? (
                <div className="space-y-2">
                  {creator.recent_orders.map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between border border-gray-100 rounded-xl px-3 py-2"
                    >
                      <span className="text-sm font-semibold text-gray-700">{order.id}</span>
                      <span className="text-sm text-gray-500">{order.status || "pending"}</span>
                      <span className="text-sm font-semibold text-[#2D333D]">${order.total_amount}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500">No recent orders.</p>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
