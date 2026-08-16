"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ShieldCheck, Mail, ArrowRight, Loader2, Phone } from "lucide-react";
import { track, EVENTS } from "@/lib/analytics";
import Link from "next/link";

export default function LoginPage() {
  const [method, setMethod] = useState<"SELECT" | "EMAIL_OTP">("SELECT");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGoogleSignIn = () => {
    setLoading(true);
    track(EVENTS.LOGIN_GOOGLE_CLICKED);
    signIn("google", { callbackUrl: "/search" });
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center">
         <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">Welcome Back</h2>
         <p className="text-slate-500 font-medium text-sm tracking-tight italic">Sign in to your secure portal.</p>
      </div>

      <div className="space-y-4">
        {method === "SELECT" && (
          <>
            <Button
              className="w-full h-14 font-bold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-all rounded-xl gap-3 shadow-sm flex items-center justify-center group"
              variant="outline"
              disabled={loading}
              onClick={handleGoogleSignIn}
            >
               <svg className="w-5 h-5 transition-transform group-hover:scale-110" viewBox="0 0 24 24">
                 <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                 <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                 <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                 <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
               </svg>
               <span className="text-sm font-bold">Continue with Google</span>
               <ArrowRight className="h-4 w-4 ml-auto text-slate-300 group-hover:translate-x-1 transition-transform" />
            </Button>

            <div className="flex items-center gap-4 py-2">
               <div className="flex-1 h-px bg-slate-100" />
               <span className="text-[10px] text-slate-300 uppercase tracking-widest font-bold">or</span>
               <div className="flex-1 h-px bg-slate-100" />
            </div>

            <Button 
               className="w-full h-14 bg-slate-400 hover:bg-slate-500 text-white font-bold rounded-xl gap-3 shadow-md flex items-center justify-center transition-all group"
               onClick={() => setMethod("EMAIL_OTP")}
            >
               <Phone className="h-5 w-5 opacity-70 group-hover:rotate-12 transition-transform" />
               <span className="text-sm font-bold">Sign In with Mobile OTP</span>
               <ArrowRight className="h-4 w-4 ml-auto opacity-40 group-hover:translate-x-1 transition-transform" />
            </Button>
          </>
        )}

        {method === "EMAIL_OTP" && (
          <form className="space-y-6">
            <div className="space-y-3">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Email / Mobile Number</label>
              <Input 
                type="email" 
                placeholder="name@company.com" 
                required 
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="h-14 border-slate-200 rounded-xl focus:ring-primary/20 font-bold px-6 bg-slate-50"
              />
            </div>
            <Button type="button" className="w-full h-14 bg-primary text-white font-bold rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 active:scale-95">
               Send Secure OTP <ArrowRight className="h-4 w-4" />
            </Button>
            <button type="button" onClick={() => setMethod("SELECT")} className="w-full text-center text-xs font-bold text-slate-300 hover:text-primary transition-colors mt-4 italic uppercase tracking-widest">← Back to selection</button>
          </form>
        )}
      </div>

      <p className="text-center text-sm font-bold tracking-tight text-slate-500">
        Don&apos;t have an account? <Link href="/register" className="text-primary hover:underline transition-colors ml-1">Join Community</Link>
      </p>
    </div>
  );
}
