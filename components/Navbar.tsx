"use client";

import { Search, MapPin, Heart, Bell, LogOut, User, ChevronDown, Menu, ShieldCheck } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useSession, signIn, signOut } from "next-auth/react";
import { track, EVENTS } from "@/lib/analytics";
import Link from "next/link";
import { useState } from "react";
import { 
  Bell as BellIcon, 
  Search as SearchIcon, 
  MapPin as MapPinIcon, 
  Plus, 
  LogIn 
} from "lucide-react";

export default function Navbar() {
  const { data: session, status } = useSession();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white shadow-sm h-16 flex items-center">
      <div className="max-w-[1600px] w-full mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Left: Logo & Search */}
        <div className="flex items-center gap-8 flex-1">
          <Link href="/" className="flex items-center gap-2 text-primary shrink-0 transition-transform hover:scale-105">
            <ShieldCheck className="h-7 w-7" />
            <span className="text-xl font-bold text-slate-900 tracking-tight">TrueAcre</span>
          </Link>

          {/* Global Search Bar (Image 4 style) */}
          <div className="hidden lg:flex items-center flex-1 max-w-xl group">
             <div className="relative flex-1 flex items-center">
                <SearchIcon className="absolute left-4 h-4 w-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                <Input 
                  type="text" 
                  placeholder="Search by District, Village, or PIN code..." 
                  className="h-11 pl-11 pr-24 bg-slate-50 border-slate-200 rounded-lg focus-visible:ring-primary focus:bg-white transition-all w-full text-sm font-medium"
                />
                <Button className="absolute right-1 top-1 bottom-1 bg-primary hover:bg-primary/90 text-white font-bold text-xs h-9 px-5 rounded-md shadow-sm">
                   Search
                </Button>
             </div>
          </div>
        </div>

        {/* Center: Nav Links */}
        <div className="hidden xl:flex items-center gap-6 mx-12">
           <Link href="/search" className="text-sm font-bold text-slate-600 hover:text-primary transition-colors uppercase tracking-tight">Explore</Link>
           <Link href="/about" className="text-sm font-bold text-slate-600 hover:text-primary transition-colors uppercase tracking-tight">About</Link>
           <Link href="/contact" className="text-sm font-bold text-slate-600 hover:text-primary transition-colors uppercase tracking-tight">Contact</Link>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          <Link href="/post-property">
             <Button variant="outline" className="hidden border-slate-200 text-slate-700 font-bold text-xs h-10 px-5 gap-2 rounded-lg bg-slate-50/50 hover:bg-white transition-all sm:flex">
                <MapPinIcon className="h-4 w-4 text-primary opacity-60" /> Post Land
             </Button>
          </Link>

          {status === "unauthenticated" ? (
             <Button onClick={() => signIn()} className="bg-primary hover:bg-primary/90 text-white font-bold text-xs h-10 px-6 rounded-lg shadow-lg shadow-primary/20">
                Sign In
             </Button>
          ) : session?.user && (
             <div className="flex items-center gap-3">
                <div className="h-4 w-px bg-slate-100 mx-2 hidden md:block" />
                <button className="relative p-2 text-slate-400 hover:text-slate-900 transition-colors">
                   <BellIcon className="h-5 w-5" />
                   <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full border-2 border-white" />
                </button>
                <div className="relative">
                  <button onClick={() => setShowUserMenu(!showUserMenu)} className="flex items-center gap-2 group p-1 pl-3 rounded-full border border-slate-100 hover:border-slate-200 transition-all bg-slate-50">
                     <span className="text-xs font-bold text-slate-600">{session.user.name?.split(' ')[0]}</span>
                     {session.user.image ? (
                       <img src={session.user.image} alt="" className="h-8 w-8 rounded-full shadow-sm" />
                     ) : (
                       <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold">
                          {session.user.name?.charAt(0)}
                       </div>
                     )}
                  </button>
                  {showUserMenu && (
                    <div className="absolute right-0 mt-3 w-56 bg-white border border-slate-100 rounded-xl shadow-xl py-3 z-[100] animate-in fade-in slide-in-from-top-2">
                       <div className="px-5 pb-3 border-b border-slate-50 mb-2">
                          <p className="text-xs font-bold text-slate-900">{session.user.name}</p>
                          <p className="text-[10px] text-slate-500 font-medium truncate italic">{session.user.email}</p>
                       </div>
                       <Link href="/dashboard/buyer" className="flex items-center gap-3 px-5 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50 hover:text-primary transition-all">
                          Dashboard
                       </Link>
                       <button onClick={() => signOut()} className="flex items-center gap-3 px-5 py-2.5 text-xs font-bold text-red-600 hover:bg-red-50 transition-all w-full text-left">
                          Sign Out
                       </button>
                    </div>
                  )}
                </div>
             </div>
          )}

          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
