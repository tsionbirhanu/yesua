"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

const ROLE_PATHS: Record<string, string> = {
  buyer: "/buyer",
  seller: "/seller",
  agent: "/agent",
  admin: "/admin",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    const userStr = localStorage.getItem("user");

    if (!token || !userStr) {
      router.replace("/login");
      return;
    }

    let user: { role?: string } = {};
    try {
      user = JSON.parse(userStr);
    } catch {
      router.replace("/login");
      return;
    }

    const role = user.role ?? "";
    const expectedPath = ROLE_PATHS[role];

    // Admin can access /admin, other roles are locked to their own path
    if (!expectedPath) {
      router.replace("/login");
      return;
    }

    // If the user is on a path that doesn't match their role, redirect them
    // Exception: allow everyone to open /buyer for cross-role product preview.
    if (pathname.startsWith("/buyer")) {
      setAuthorized(true);
      return;
    }

    if (!pathname.startsWith(expectedPath)) {
      router.replace(expectedPath);
      return;
    }

    setAuthorized(true);
  }, [pathname, router]);

  if (!authorized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFF4E6]">
        <div className="text-[#5D2A12] text-sm font-medium">Loading…</div>
      </div>
    );
  }

  return <>{children}</>;
}
