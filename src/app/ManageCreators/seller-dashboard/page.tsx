"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Creator = {
  id: string;
  full_name: string;
  phone: string | null;
  location: string | null;
  shop_name: string | null;
  verification_status: string | null;
  is_active: boolean | null;
  created_at: string | null;
};

type DashboardStats = {
  total_creators: number;
  active_creators: number;
  verified_creators: number;
  pending_verifications: number;
  active_listings: number;
};

export default function SellerDashboardListPage() {
  const [creators, setCreators] = useState<Creator[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      const token = localStorage.getItem("access_token");
      if (!token) {
        setError("Please login as admin first.");
        setLoading(false);
        return;
      }

      try {
        const res = await fetch("/api/admin/creators?page=1&limit=100", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const payload = await res.json();
        if (!res.ok || !payload?.success) {
          throw new Error(payload?.error || "Failed to load registered sellers");
        }

        const data = payload?.data;
        setCreators((data?.creators ?? []) as Creator[]);
        setStats((data?.stats ?? null) as DashboardStats | null);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Something went wrong";
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return (
    <div className="min-h-screen bg-[#FDF8F3] p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between gap-3 mb-6">
          <div>
            <h1 className="text-3xl font-serif font-bold text-[#2D333D]">
              Seller Dashboard
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Registered sellers list from real database records.
            </p>
          </div>
          <Link
            href="/ManageCreators"
            className="px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm font-semibold text-gray-700"
          >
            Back to Manage Creators
          </Link>
        </div>

        {stats ? (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
            <div className="bg-white rounded-2xl p-4 border border-gray-100">
              <p className="text-xs text-gray-500">Total</p>
              <p className="text-xl font-bold text-[#2D333D]">{stats.total_creators}</p>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-gray-100">
              <p className="text-xs text-gray-500">Active</p>
              <p className="text-xl font-bold text-[#2D333D]">{stats.active_creators}</p>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-gray-100">
              <p className="text-xs text-gray-500">Verified</p>
              <p className="text-xl font-bold text-[#2D333D]">{stats.verified_creators}</p>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-gray-100">
              <p className="text-xs text-gray-500">Pending</p>
              <p className="text-xl font-bold text-[#2D333D]">{stats.pending_verifications}</p>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-gray-100">
              <p className="text-xs text-gray-500">Listings</p>
              <p className="text-xl font-bold text-[#2D333D]">{stats.active_listings}</p>
            </div>
          </div>
        ) : null}

        <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden">
          <div className="grid grid-cols-12 gap-2 px-4 py-3 bg-gray-50 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
            <div className="col-span-3">Name</div>
            <div className="col-span-2">Shop</div>
            <div className="col-span-2">Location</div>
            <div className="col-span-2">Phone</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-1 text-right">Open</div>
          </div>

          {loading ? (
            <p className="px-4 py-8 text-sm text-gray-500">Loading sellers...</p>
          ) : null}

          {error ? (
            <p className="mx-4 my-4 text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>
          ) : null}

          {!loading && !error && creators.length === 0 ? (
            <p className="px-4 py-8 text-sm text-gray-500">No registered sellers found.</p>
          ) : null}

          {!loading && !error
            ? creators.map((creator) => (
                <div
                  key={creator.id}
                  className="grid grid-cols-12 gap-2 px-4 py-4 border-t border-gray-100 items-center text-sm"
                >
                  <div className="col-span-3 font-semibold text-[#2D333D]">
                    <Link
                      href={`/ManageCreators/seller-dashboard/${creator.id}`}
                      className="hover:underline"
                    >
                      {creator.full_name}
                    </Link>
                  </div>
                  <div className="col-span-2 text-gray-600 truncate">
                    {creator.shop_name || "-"}
                  </div>
                  <div className="col-span-2 text-gray-600 truncate">
                    {creator.location || "-"}
                  </div>
                  <div className="col-span-2 text-gray-600 truncate">
                    {creator.phone || "-"}
                  </div>
                  <div className="col-span-2">
                    <span className="px-2 py-1 rounded-full text-xs bg-amber-50 text-amber-700">
                      {creator.verification_status || "pending"}
                    </span>
                  </div>
                  <div className="col-span-1 text-right">
                    <Link
                      href={`/ManageCreators/seller-dashboard/${creator.id}`}
                      className="text-[#5C2D18] font-bold hover:underline"
                    >
                      View
                    </Link>
                  </div>
                </div>
              ))
            : null}
        </div>
      </div>
    </div>
  );
}
