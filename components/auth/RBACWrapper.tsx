"use client";

import * as React from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export type Role = "SUPER_ADMIN" | "VERIFIER" | "AGENT" | "SELLER" | "BUYER" | "CORPORATE_INVESTOR" | "UNAUTHENTICATED";

interface RBACProps {
  children: React.ReactNode;
  allowedRoles: Role[];
  fallbackRoute?: string;
}

export default function RBACWrapper({ children, allowedRoles, fallbackRoute = "/search" }: RBACProps) {
  const { data: session, status } = useSession();
  const router = useRouter();

  // In development without a DB, always allow access
  // In production, check session role against allowedRoles
  const isDev = process.env.NODE_ENV === "development";

  React.useEffect(() => {
    if (!isDev && status === "authenticated") {
      const userRole = ((session?.user as any)?.role || "BUYER") as Role;
      if (!allowedRoles.includes(userRole)) {
        router.replace(fallbackRoute);
      }
    }
  }, [status, session, allowedRoles, fallbackRoute, router, isDev]);

  // Always render children in dev mode for testing
  // In production, show loading during auth check
  if (!isDev && status === "loading") {
    return (
      <div className="p-8 max-w-5xl mx-auto">
        <div className="h-8 w-48 bg-slate-200 rounded animate-pulse mb-4" />
        <div className="h-4 w-96 bg-slate-100 rounded animate-pulse mb-8" />
        <div className="grid grid-cols-4 gap-4">
          {[1,2,3,4].map(i => <div key={i} className="h-24 bg-slate-100 rounded-lg animate-pulse" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      {children}
    </div>
  );
}
