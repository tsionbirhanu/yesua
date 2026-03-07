"use client";

import React, { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";
import {
  Search,
  Filter,
  Mail,
  Phone,
  Calendar,
  UserCheck,
  Shield,
  Store,
  Handshake,
} from "lucide-react";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

const AdminUsersPage = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const tabs = [
    { id: "all", label: "All Users" },
    { id: "buyer", label: "Buyers" },
    { id: "seller", label: "Sellers" },
    { id: "agent", label: "Agents" },
    { id: "admin", label: "Admins" },
  ];

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      setLoading(false);
      return;
    }
    const roleParam = activeTab !== "all" ? `&role=${activeTab}` : "";
    fetch(`/api/admin/users?limit=100${roleParam}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => {
        if (d.data) {
          setUsers(
            d.data.map((u: any) => ({
              id: u.id,
              name: u.full_name,
              email: u.email,
              role: u.role,
              status: u.is_active ? "active" : "inactive",
              joined: u.created_at,
            })),
          );
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [activeTab]);

  const filteredUsers =
    activeTab === "all" ? users : users.filter((u) => u.role === activeTab);

  return (
    <DashboardLayout allowedRoles={["admin"]}>
      <PageHeader
        title="User Management"
        subtitle="Manage all platform members, audit accounts, and monitor registrations."
      />

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden mb-10">
        <div className="p-8 flex flex-col lg:flex-row items-center justify-between gap-6 border-b border-gray-50 bg-gray-50/30">
          <div className="flex items-center gap-1 bg-white p-1.5 rounded-2xl border border-gray-100 shadow-inner overflow-x-auto w-full lg:w-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-[#5f230c] text-white shadow-lg shadow-[#5f230c]/20"
                    : "text-gray-400 hover:text-gray-900"
                }`}>
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-64">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={16}
            />
            <input
              type="text"
              placeholder="Search by name or email..."
              className="w-full h-12 pl-11 pr-4 bg-white border border-gray-100 rounded-xl outline-none focus:border-[#5f230c] text-sm font-bold shadow-inner"
            />
          </div>
        </div>

        {loading ? (
          <div className="py-20">
            <LoadingSpinner />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50/50 text-[10px] font-black uppercase tracking-widest text-gray-400">
                <tr>
                  <th className="px-8 py-5">User</th>
                  <th className="px-8 py-5">Role</th>
                  <th className="px-8 py-5">Status</th>
                  <th className="px-8 py-5">Joined</th>
                  <th className="px-8 py-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-gray-50 transition-all group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-white border border-gray-100 shadow-inner flex items-center justify-center text-gray-400 font-black uppercase">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-black text-gray-900 leading-tight">
                            {user.name}
                          </p>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2">
                        {user.role === "admin" && (
                          <Shield size={14} className="text-red-500" />
                        )}
                        {user.role === "seller" && (
                          <Store size={14} className="text-blue-500" />
                        )}
                        {user.role === "agent" && (
                          <Handshake size={14} className="text-purple-500" />
                        )}
                        {user.role === "buyer" && (
                          <UserCheck size={14} className="text-green-500" />
                        )}
                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                          {user.role}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="px-2.5 py-1 bg-green-50 text-green-700 text-[8px] font-black uppercase tracking-widest rounded-full border border-green-100">
                        {user.status}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2 text-xs text-gray-400 font-bold">
                        <Calendar size={14} />
                        {user.joined}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button className="bg-white border border-gray-100 text-gray-400 font-black px-4 py-2 rounded-xl text-[10px] uppercase tracking-widest hover:bg-gray-900 hover:text-white transition-all shadow-sm active:scale-95">
                        Manage User
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="bg-blue-50 border border-blue-100 p-6 rounded-3xl flex items-center gap-4">
        <div className="p-3 bg-white rounded-2xl shadow-sm text-blue-500">
          <Shield size={24} />
        </div>
        <div>
          <h4 className="font-black text-gray-900 text-sm leading-tight">
            Advanced Controls Coming Soon
          </h4>
          <p className="text-blue-600 text-xs font-medium">
            Bulk actions, role permissions, and activity logs are being
            developed.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminUsersPage;
