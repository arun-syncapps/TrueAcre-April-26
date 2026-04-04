import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Lock, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function OTPVerificationPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 font-sans px-4">
      <div className="w-full max-w-md bg-white p-8 md:p-10 rounded-xl shadow-lg border border-slate-100 relative text-center">
        
        <div className="mb-6 flex justify-center">
           <div className="bg-primary/10 p-4 rounded-full text-primary">
              <ShieldCheck className="h-8 w-8" />
           </div>
        </div>

        <h1 className="text-2xl font-bold mb-2 text-slate-900">Secure Verification</h1>
        <p className="text-sm text-slate-500 mb-8 max-w-xs mx-auto">We&apos;ve sent a 6-digit confirmation code to your email. Enter it below to proceed.</p>

        <form className="space-y-6">
          <div className="flex justify-center gap-2 mb-2">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Input 
                key={i}
                type="text" 
                maxLength={1}
                className="w-12 h-14 text-center text-xl font-bold bg-slate-50 border-slate-200 focus:bg-white focus:border-primary focus:ring-1 focus:ring-primary shadow-sm rounded-md"
              />
            ))}
          </div>

          <p className="text-xs text-slate-500 flex items-center justify-center gap-1 font-medium">
             <Lock className="h-3 w-3" /> Code valid for 10:00
          </p>

          <Button type="button" className="w-full py-6 bg-primary text-white font-semibold text-base mt-2">
            Verify & Secure Login
          </Button>

          <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-sm font-medium">
             <span className="text-slate-500">Didn&apos;t receive the code?</span>
             <Button variant="link" className="text-primary p-0 h-auto">Resend Email</Button>
          </div>
        </form>

        <Link href="/auth/login" className="absolute top-6 left-6 text-sm text-slate-400 hover:text-slate-900 font-medium tracking-wide">
           &larr; Back
        </Link>
      </div>
    </div>
  );
}
