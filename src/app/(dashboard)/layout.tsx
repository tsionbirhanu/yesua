"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

export default function DashboardGate({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const userStr = localStorage.getItem("yesua_user");

    if (!userStr) {
      router.replace("/login");
      return;
    }

    let user: any = {};
    try {
      user = JSON.parse(userStr);
    } catch {
      router.replace("/login");
      return;
    }

    const role = user.role;
    if (!role) {
      router.replace("/login");
      return;
    }

    // Role-based path enforcement
    const pathParts = pathname.split('/');
    const currentDashboardRole = pathParts[2]; // /dashboard/[role]/...

    if (currentDashboardRole && currentDashboardRole !== role) {
      router.replace(`/dashboard/${role}`);
      return;
    }

    setAuthorized(true);
  }, [pathname, router]);

  if (!authorized) {
    return <LoadingSpinner fullPage />;
  }

  return <>{children}</>;
}
