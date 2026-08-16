"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Heart, 
  MapPin, 
  PlusCircle, 
  Settings, 
  LogOut, 
  User, 
  Users, 
  BarChart3,
  ListTodo,
  ShieldCheck,
  Home,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";

const MENU_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard/buyer" },
  { icon: Heart, label: "Saved Properties", href: "/dashboard/wishlist" },
  { icon: ListTodo, label: "Manage Listings", href: "/dashboard/listings" },
  { icon: Users, label: "CRM Pipeline", href: "/dashboard/crm" },
  { icon: User, label: "Profile & Analytics", href: "/dashboard/profile" },
  { icon: PlusCircle, label: "Post Property", href: "/post-property" },
  { icon: ShieldCheck, label: "Admin Panel", href: "/dashboard/admin" },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300" 
          onClick={onClose}
        />
      )}

      <div className={`
        fixed left-0 top-0 h-screen bg-white border-r border-slate-200 z-50 flex flex-col transition-transform duration-300 ease-in-out w-64
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}>
        <div className="p-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-primary">
            <ShieldCheck className="h-7 w-7" />
            <span className="text-xl font-bold tracking-tight text-slate-900">TrueAcre</span>
          </Link>
          <button onClick={onClose} className="lg:hidden p-2 text-slate-400 hover:text-slate-900 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto scrollbar-hide">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4 mb-4">Discovery</p>
          {MENU_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.href} 
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  isActive 
                    ? "bg-primary/5 text-primary shadow-sm shadow-primary/5" 
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <item.icon className={`h-4.5 w-4.5 ${isActive ? "text-primary" : "text-slate-400"}`} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100 space-y-1 bg-slate-50/50">
          <Link 
            href="/dashboard/profile"
            onClick={onClose}
            className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold text-slate-500 hover:bg-white hover:text-slate-900 transition-all border border-transparent hover:border-slate-200"
          >
            <User className="h-4.5 w-4.5 text-slate-400" />
            My Account
          </Link>
          <Link 
            href="/"
            onClick={onClose}
            className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold text-slate-500 hover:bg-white hover:text-slate-900 transition-all border border-transparent hover:border-slate-200"
          >
            <Home className="h-4.5 w-4.5 text-slate-400" />
            Site Home
          </Link>
        </div>
      </div>
    </>
  );
}
