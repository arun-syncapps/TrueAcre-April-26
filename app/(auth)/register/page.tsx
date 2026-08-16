"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { 
  User, 
  Tractor, 
  Briefcase, 
  Building2, 
  CheckCircle2, 
  ArrowRight,
  Phone,
  Mail
} from "lucide-react";
import { track } from "@/lib/analytics";
import Link from "next/link";

const ROLES = [
  { 
    id: "BUYER", 
    label: "Individual Buyer", 
    desc: "Searching for farmland investments", 
    icon: User,
    color: "blue" 
  },
  { 
    id: "SELLER", 
    label: "Farmer / Seller", 
    desc: "Want to list your agricultural land", 
    icon: Tractor,
    color: "green" 
  },
  { 
    id: "AGENT", 
    label: "Broker / Agent", 
    desc: "Manage and sell land on behalf of others", 
    icon: Briefcase,
    color: "yellow" 
  },
  { 
    id: "CORPORATE", 
    label: "Corporate Investor", 
    desc: "Institutional farmland portfolio management", 
    icon: Building2,
    color: "purple" 
  }
];

const COLOR_MAP: Record<string, string> = {
  blue: "border-blue-100 hover:border-blue-400 bg-blue-50/10",
  green: "border-green-100 hover:border-green-400 bg-green-50/10",
  yellow: "border-yellow-100 hover:border-yellow-400 bg-yellow-50/10",
  purple: "border-purple-100 hover:border-purple-400 bg-purple-50/10",
};

const ICON_COLOR_MAP: Record<string, string> = {
  blue: "text-blue-600",
  green: "text-green-600",
  yellow: "text-yellow-600",
  purple: "text-purple-600",
};

export default function RegisterStep1() {
  const [role, setRole] = useState("BUYER");
  const router = useRouter();

  const handleNext = () => {
    track("registration_role_selected", { role });
    router.push("/search"); // Simple shortcut for now or next step logic
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center">
         <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">Create your account</h2>
         <p className="text-slate-500 font-medium text-sm tracking-tight">Choose how you want to use TrueAcre.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ROLES.map((r) => (
           <div 
              key={r.id} 
              className={`p-6 border-2 rounded-2xl cursor-pointer transition-all duration-300 relative group ${role === r.id ? 'border-primary bg-white shadow-xl -translate-y-1 scale-[1.02]' : 'border-slate-100 bg-white hover:bg-slate-50'}`}
              onClick={() => setRole(r.id)}
           >
              <div className="flex flex-col gap-4">
                 <div className={`h-12 w-12 rounded-xl flex items-center justify-center transition-colors ${role === r.id ? 'bg-primary/10' : 'bg-slate-50 group-hover:bg-white'}`}>
                    <r.icon className={`h-6 w-6 ${role === r.id ? 'text-primary' : 'text-slate-400'}`} />
                 </div>
                 <div>
                    <h4 className="font-bold text-slate-900 text-sm mb-1">{r.label}</h4>
                    <p className="text-[10px] text-slate-400 font-semibold leading-tight">{r.desc}</p>
                 </div>
              </div>
              {role === r.id && (
                <div className="absolute top-4 right-4">
                   <CheckCircle2 className="h-5 w-5 text-primary" />
                </div>
              )}
           </div>
        ))}
      </div>

      <div className="space-y-4">
         <Button
            className="w-full h-14 font-bold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-all rounded-xl gap-3 shadow-sm flex items-center justify-center"
            variant="outline"
         >
            <svg className="w-5 h-5 transition-transform group-hover:scale-110" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <span className="text-sm font-bold">Continue with Google</span>
            <ArrowRight className="h-4 w-4 ml-auto text-slate-300" />
         </Button>

         <div className="flex items-center gap-4 py-2">
            <div className="flex-1 h-px bg-slate-100" />
            <span className="text-[10px] text-slate-300 uppercase tracking-widest font-bold">or</span>
            <div className="flex-1 h-px bg-slate-100" />
         </div>

         <Button 
            className="w-full h-14 bg-slate-400 hover:bg-slate-500 text-white font-bold rounded-xl gap-3 shadow-md flex items-center justify-center transition-all group"
            onClick={handleNext}
         >
            <Phone className="h-5 w-5 opacity-70 group-hover:rotate-12 transition-transform" />
            <span className="text-sm font-bold">Sign Up with Mobile OTP</span>
            <ArrowRight className="h-4 w-4 ml-auto opacity-40 group-hover:translate-x-1 transition-transform" />
         </Button>
      </div>

      <p className="text-center text-sm font-bold tracking-tight text-slate-500">
        Already have an account? <Link href="/login" className="text-primary hover:underline transition-colors ml-1">Sign In</Link>
      </p>
    </div>
  );
}
