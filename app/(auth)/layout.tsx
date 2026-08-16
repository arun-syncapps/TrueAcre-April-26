"use client";

import { ShieldCheck, TrendingUp, Users, MapPin } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isRegister = pathname.includes("register");

  return (
    <div className="flex min-h-screen bg-white font-sans">
      {/* Left Pane - Brand & Stats */}
      <div className="hidden lg:flex lg:w-[450px] bg-slate-950 text-white flex-col p-12 relative overflow-hidden shrink-0">
        {/* Subtle decorative grid/plus pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        
        <Link href="/" className="flex items-center gap-2 mb-20 relative z-10 transition-transform hover:scale-105">
           <ShieldCheck className="h-8 w-8 text-primary" />
           <span className="text-2xl font-bold tracking-tight">TrueAcre</span>
        </Link>

        <div className="flex-1 relative z-10">
           <h1 className="text-4xl font-bold leading-[1.1] mb-8 max-w-xs">
              Join India&apos;s most <span className="text-primary">trusted</span> farmland community.
           </h1>
           <p className="text-slate-400 font-medium mb-12">Set up your account in 3 simple steps.</p>

           {isRegister && (
             <div className="space-y-8">
                {[
                  { step: 1, label: "Identity & Role", active: true },
                  { step: 2, label: "Profile Details", active: false },
                  { step: 3, label: "KYC Verification", active: false, extra: "(Optional)" }
                ].map((item) => (
                  <div key={item.step} className="flex items-center gap-4 group cursor-default">
                     <div className={`h-10 w-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${item.active ? 'bg-primary text-white scale-110 shadow-lg shadow-primary/30' : 'bg-slate-800 text-slate-500 border border-slate-700'}`}>
                        {item.step}
                     </div>
                     <div className="flex items-center gap-2">
                        <span className={`font-bold text-sm tracking-tight ${item.active ? 'text-white' : 'text-slate-500'}`}>{item.label}</span>
                        {item.extra && <span className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">{item.extra}</span>}
                     </div>
                  </div>
                ))}
             </div>
           )}
        </div>

        {/* Bottom Stats */}
        <div className="grid grid-cols-3 gap-4 pt-12 border-t border-slate-800 relative z-10">
           {[
             { label: "Verified Plots", value: "10K+", icon: MapPin },
             { label: "Active Users", value: "50K+", icon: Users },
             { label: "Transacted", value: "₹800Cr", icon: TrendingUp },
           ].map((stat, i) => (
             <div key={i} className="space-y-1">
                <div className="flex items-center gap-2 mb-1 opacity-40">
                   <stat.icon className="h-3 w-3" />
                </div>
                <p className="text-lg font-bold text-white leading-none">{stat.value}</p>
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">{stat.label}</p>
             </div>
           ))}
        </div>
      </div>

      {/* Right Pane - Form Card */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-slate-50/50">
         <div className="w-full max-w-lg">
            {children}
         </div>
      </div>
    </div>
  );
}
