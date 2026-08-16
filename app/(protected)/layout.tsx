"use client";

import Sidebar from "@/components/Sidebar";
import { User, Bell, Search, Menu, X, ChevronDown } from "lucide-react";
import { useSession } from "next-auth/react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#F8FAFC] font-sans overflow-hidden">
      {/* Sidebar with Toggle State */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Area */}
      <div className="flex-1 flex flex-col lg:pl-64 h-full relative">
        {/* Responsive Header Bar */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 md:px-8 flex items-center justify-between sticky top-0 z-30 shadow-sm">
          <div className="flex items-center gap-4 flex-1">
             <Button 
                variant="ghost" 
                size="icon" 
                className="lg:hidden h-10 w-10 text-slate-500 hover:text-slate-900" 
                onClick={() => setSidebarOpen(true)}
             >
                <Menu className="h-6 w-6" />
             </Button>

             <div className="hidden md:flex items-center gap-2">
                <span className="text-sm font-bold text-slate-800">Welcome, {session?.user?.name?.split(' ')[0] || "User"}</span>
                <span className="h-4 w-px bg-slate-200 mx-2" />
             </div>

             <div className="relative max-w-md w-full hidden sm:block group">
               <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-primary transition-colors" />
               <Input 
                  placeholder="Universal Search..." 
                  className="h-10 pl-11 bg-slate-50 border-none rounded-lg text-sm font-medium focus-visible:ring-primary focus-visible:bg-white transition-all shadow-inner" 
               />
             </div>
          </div>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2 md:gap-4 ml-4">
            <button className="h-10 w-10 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors text-slate-400 relative">
               <Bell className="h-5 w-5" />
               <span className="absolute top-2 right-2 h-2.5 w-2.5 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="flex items-center gap-2 p-1.5 rounded-full border border-slate-100 bg-slate-50 hover:bg-white transition-all cursor-pointer shadow-sm">
               {session?.user?.image ? (
                 <img src={session.user.image} alt="" className="h-8 w-8 object-cover rounded-full shadow-sm" />
               ) : (
                 <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold shadow-sm">
                   {session?.user?.name?.charAt(0) || "U"}
                 </div>
               )}
               <ChevronDown className="h-3.5 w-3.5 text-slate-400 mr-1 hidden sm:block" />
            </div>
          </div>
        </header>

        {/* Responsive Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#F8FAFC]">
           <div className="max-w-7xl mx-auto space-y-8 pb-12">
             {children}
           </div>
        </main>
      </div>
    </div>
  );
}
