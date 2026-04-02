"use client";

import { SessionProvider } from "next-auth/react";
import { useEffect } from "react";
import { initAnalytics } from "@/lib/analytics";

export default function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    initAnalytics();
  }, []);

  return (
    <SessionProvider>{children}</SessionProvider>
  );
}
