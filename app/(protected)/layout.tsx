"use client";

import { LayoutDashboard, Heart, Search, Bell, Settings, LogOut, MapPin, FileText, Users, BarChart3 } from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const pathname = usePathname();

  const userName = session?.user?.name || "User";
  const role = ((session?.user as any)?.role as string) || "BUYER";

  const navItems = [
    { href: "/dashboard/buyer", label: "Dashboard", icon: LayoutDashboard, roles: ["BUYER"] },
    { href: "/dashboard/buyer/wishlist", label: "Saved Properties", icon: Heart, roles: ["BUYER"] },
    { href: "/dashboard/seller", label: "Dashboard", icon: LayoutDashboard, roles: ["SELLER", "AGENT"] },
    { href: "/dashboard/seller/listings", label: "Manage Listings", icon: FileText, roles: ["SELLER", "AGENT"] },
    { href: "/dashboard/agent", label: "CRM Pipeline", icon: Users, roles: ["AGENT"] },
    { href: "/dashboard/profile", label: "Profile & Analytics", icon: BarChart3, roles: ["SELLER", "AGENT", "SUPER_ADMIN"] },
    { href: "/post-property", label: "Post Property", icon: MapPin, roles: ["SELLER", "AGENT"] },
    { href: "/admin", label: "Admin Panel", icon: Settings, roles: ["SUPER_ADMIN", "VERIFIER"] },
  ];

  // In dev, show all nav items; in prod, filter by role
  const isDev = process.env.NODE_ENV === "development";
  const visibleItems = isDev ? navItems : navItems.filter(item => item.roles.includes(role));

  return (
    <div className="flex h-screen bg-slate-50 font-sans overflow-hidden">
      <aside className="w-64 border-r bg-white hidden md:flex flex-col">
        <div className="h-16 flex items-center border-b px-6">
          <Link href="/" className="text-xl font-bold tracking-tight text-primary flex items-center gap-2">
            <MapPin className="h-5 w-5" /> TrueAcre Portal
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-1">
          <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest px-3 mb-3">Navigation</p>
          {visibleItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? "bg-primary/10 text-primary" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}>
                <item.icon className="h-4.5 w-4.5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t p-3 space-y-1">
          <Link href="/user/profile" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 font-medium">
            <Settings className="h-4 w-4" /> Settings
          </Link>
          <Link href="/" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 font-medium">
            <Search className="h-4 w-4" /> Back to Home
          </Link>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 bg-slate-50">
        <header className="h-16 border-b flex items-center px-6 bg-white shrink-0 justify-between">
          <h1 className="text-lg font-semibold text-slate-900">Welcome, {userName}</h1>
          <div className="flex items-center gap-3">
            <Bell className="h-5 w-5 text-slate-400" />
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white font-bold text-sm">
              {userName.charAt(0)}
            </span>
          </div>
        </header>

        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
