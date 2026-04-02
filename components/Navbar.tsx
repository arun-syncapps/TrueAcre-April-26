"use client";

import { Search, MapPin, Heart, Bell, LogOut, User, ChevronDown, Menu, ShieldCheck } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useSession, signIn, signOut } from "next-auth/react";
import { track, EVENTS } from "@/lib/analytics";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const { data: session, status } = useSession();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur-sm">
      <div className="flex h-16 items-center px-4 md:px-6">
        {/* Logo */}
        <Link href="/search" className="flex items-center gap-2 mr-6 text-primary shrink-0" onClick={() => track(EVENTS.NAV_ITEM_CLICKED, { item: "logo" })}>
          <MapPin className="h-6 w-6 font-bold" />
          <span className="text-xl font-bold text-slate-900 tracking-tight">TrueAcre</span>
        </Link>

        {/* Global Search */}
        <div className="flex-1 flex max-w-lg items-center relative gap-2 hidden md:flex">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input 
              type="text" 
              placeholder="Search by District, Village, or PIN code..." 
              className="w-full pl-9 bg-slate-50 border-slate-200 focus-visible:ring-primary h-10"
              onFocus={() => track(EVENTS.SEARCH_QUERY, { action: "focus" })}
            />
          </div>
          <Button variant="default" onClick={() => track(EVENTS.SEARCH_QUERY, { action: "click" })}>Search</Button>
        </div>

        {/* Nav Links */}
        <div className="hidden lg:flex items-center gap-1 ml-6">
          <Link href="/search">
            <Button variant="ghost" className="text-slate-600 font-medium text-sm" onClick={() => track(EVENTS.NAV_ITEM_CLICKED, { item: "explore" })}>Explore</Button>
          </Link>
          <Link href="/about">
            <Button variant="ghost" className="text-slate-600 font-medium text-sm">About</Button>
          </Link>
          <Link href="/contact">
            <Button variant="ghost" className="text-slate-600 font-medium text-sm">Contact</Button>
          </Link>
        </div>

        {/* Actions */}
        <div className="ml-auto flex items-center space-x-2">
          {status === "loading" && (
            <div className="h-8 w-20 bg-slate-100 animate-pulse rounded-md" />
          )}

          {status === "unauthenticated" && (
            <>
              <Link href="/post-property">
                <Button variant="outline" className="hidden sm:inline-flex text-slate-700 font-medium gap-2 text-sm">
                  <MapPin className="h-4 w-4" /> Post Land
                </Button>
              </Link>
              <Button variant="default" className="font-medium text-sm" onClick={() => { track(EVENTS.NAV_ITEM_CLICKED, { item: "sign_in" }); signIn(); }}>
                Sign In
              </Button>
            </>
          )}

          {status === "authenticated" && session?.user && (
            <div className="flex items-center gap-2">
              <Link href="/dashboard/buyer/wishlist">
                <Button variant="ghost" size="icon" className="text-slate-500 hover:text-red-500 relative">
                  <Heart className="h-5 w-5" />
                </Button>
              </Link>
              <Button variant="ghost" size="icon" className="text-slate-500 relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </Button>

              {/* User Dropdown */}
              <div className="relative">
                <button
                  className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-100 transition-colors"
                  onClick={() => setShowUserMenu(!showUserMenu)}
                >
                  {session.user.image ? (
                    <img src={session.user.image} alt="" className="h-8 w-8 rounded-full border border-slate-200" />
                  ) : (
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white font-bold text-sm">
                      {session.user.name?.charAt(0) || "U"}
                    </span>
                  )}
                  <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 top-12 w-56 bg-white border rounded-lg shadow-lg py-2 z-50">
                    <div className="px-4 py-2 border-b">
                      <p className="font-semibold text-sm text-slate-900 truncate">{session.user.name}</p>
                      <p className="text-xs text-slate-500 truncate">{session.user.email}</p>
                    </div>
                    <Link href="/user/profile" className="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                      <User className="h-4 w-4" /> My Profile
                    </Link>
                    {(session.user as any).role === "SUPER_ADMIN" && (
                      <Link href="/admin" className="flex items-center gap-2.5 px-4 py-2 text-sm text-indigo-600 font-bold hover:bg-indigo-50">
                        <ShieldCheck className="h-4 w-4" /> Admin Panel
                      </Link>
                    )}
                    <Link href={`/dashboard/${(session.user as any).role?.toLowerCase() || 'buyer'}`} className="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                      <Heart className="h-4 w-4" /> Dashboard
                    </Link>
                    <div className="border-t mt-1 pt-1">
                      <button onClick={() => signOut()} className="flex items-center gap-2.5 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                        <LogOut className="h-4 w-4" /> Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Mobile menu toggle */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Mobile Search */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pb-4 border-t bg-white space-y-3 pt-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input type="text" placeholder="Search farmlands..." className="w-full pl-9 bg-slate-50 border-slate-200 h-10" />
          </div>
          <div className="flex flex-col gap-1">
            <Link href="/search" className="py-2 px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded">Explore Map</Link>
            <Link href="/about" className="py-2 px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded">About Us</Link>
            <Link href="/contact" className="py-2 px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded">Contact</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
