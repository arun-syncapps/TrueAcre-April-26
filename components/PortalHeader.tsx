"use client";

import { Bell, User, Search, MapPin, Zap } from "lucide-react";
import { Button } from "./ui/button";
import { useSession } from "next-auth/react";
import Link from "next/link";

export default function PortalHeader() {
  const { data: session } = useSession();

  return (
    <header className="h-20 px-8 lg:px-12 border-b border-slate-100 bg-white/95 backdrop-blur-3xl flex items-center justify-between sticky top-0 z-30 shadow-sm shadow-slate-100/50">
      <div className="flex items-center gap-6">
        <h1 className="text-sm font-black text-slate-900 tracking-tighter uppercase italic flex items-center gap-2">
           <Zap className="h-4 w-4 text-primary fill-primary" />
           Welcome, <span className="text-primary not-italic">{session?.user?.name || "User"}</span>
        </h1>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-2 bg-slate-50 border border-slate-100 rounded-full py-1.5 px-4 pr-1.5 shadow-inner">
           <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest pl-1">Server Status</p>
           <div className="h-5 px-3 rounded-full bg-emerald-500 flex items-center justify-center text-[9px] font-black text-white uppercase tracking-widest shadow-xl shadow-emerald-500/20">Active</div>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="text-slate-400 hover:text-primary relative h-10 w-10 hover:bg-slate-50 rounded-xl transition-all border border-transparent hover:border-slate-100">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white shadow-xl animate-pulse" />
          </Button>
          
          <button className="flex items-center gap-3 group transition-all">
             <div className="flex flex-col items-end hidden lg:flex mr-1">
                <p className="text-[10px] font-black text-slate-900 uppercase tracking-tighter leading-none">{session?.user?.name || "Anonymous"}</p>
                <p className="text-[9px] font-black text-primary uppercase tracking-[0.2em] leading-none mt-1">Verified Portal ID</p>
             </div>
             <div className="h-10 w-10 rounded-xl bg-slate-900 flex items-center justify-center text-white text-xs font-black border-2 border-slate-100 shadow-xl group-hover:scale-105 transition-transform">
               {session?.user?.name?.charAt(0) || <User className="h-5 w-5" />}
             </div>
          </button>
        </div>
      </div>
    </header>
  );
}
