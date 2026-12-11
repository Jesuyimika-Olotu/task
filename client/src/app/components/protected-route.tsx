"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { User, UserRole } from "../types";
import { getCurrentUser } from "../lib/storage";

export default function ProtectedRoute({
  role,
  children,
}: {
  role: UserRole;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const user: User | null = getCurrentUser();

    if (!user) {
      router.replace("/login");
      return;
    }

    if (user.role !== role) {
      router.replace(`/dashboard/${user.role.toLowerCase()}`);
      return;
    }

    setAllowed(true);
  }, [role, router]);

  if (!allowed) {
    return (
      <div className="container-shell py-20 text-center text-slate-500">
        Loading your dashboard...
      </div>
    );
  }

  return <>{children}</>;
}
