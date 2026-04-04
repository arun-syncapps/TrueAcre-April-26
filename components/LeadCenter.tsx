"use client";

import { useState } from "react";
import { useSession, signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Calculator, Zap, TrendingUp, Info, Calendar, 
  Clock, ShieldCheck, Mail, ArrowRight, Loader2, Sparkles, CheckCircle
} from "lucide-react";
import { track } from "@/lib/analytics";

import type { PropertySummary } from "@/types/property";

interface LeadCenterProps {
  property: PropertySummary;
}

export default function LeadCenter({ property }: LeadCenterProps) {
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showVisit, setShowVisit] = useState(false);
  const [visitDate, setVisitDate] = useState("");

  const revenue = (property.price * 0.08); // 8% avg farm yield
  const netProfit = revenue * 0.65; // 35% expenses

  const handleInquiry = async () => {
    if (!session) return signIn("google");
    
    setLoading(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          propertyId: property.id,
          visitDate: visitDate || null,
          message: showVisit ? `Requested site visit on ${visitDate}.` : "Requesting documentation and pricing details.",
          budget: `₹${(property.price / 100000).toFixed(0)}L`
        }),
      });

      if (!res.ok) throw new Error("Failed to send inquiry");
      
      setSubmitted(true);
      track("property_lead_generated", { propertyId: property.id, visit: !!visitDate });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <Card className="sticky top-24 border-2 border-emerald-100 shadow-2xl rounded-[2.5rem] overflow-hidden bg-emerald-50">
        <CardContent className="p-10 text-center space-y-6">
           <div className="h-20 w-20 bg-white rounded-full flex items-center justify-center mx-auto shadow-xl">
              <CheckCircle className="h-10 w-10 text-emerald-600 animate-bounce" />
           </div>
           <div>
              <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Inquiry Secured</h3>
              <p className="text-xs font-bold text-emerald-700 uppercase tracking-widest mt-2">{property.location?.name || "The Owner"} is reviewing your profile.</p>
           </div>
           <p className="text-[10px] text-slate-500 font-bold leading-relaxed uppercase">You will receive the 15-year Document Audit via WhatsApp shortly.</p>
           <Button variant="outline" className="w-full h-14 border-emerald-200 text-emerald-700 font-black uppercase text-[10px] tracking-widest bg-white" onClick={() => setSubmitted(false)}>Browse More Assets</Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="sticky top-24 border-2 border-slate-100 shadow-2xl rounded-[2.5rem] overflow-hidden">
      <CardHeader className="bg-slate-950 text-white p-8 border-b border-white/10">
        <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Calculator className="h-5 w-5 text-primary" />
            </div>
            <CardTitle className="text-xl font-black uppercase tracking-tighter">Invest IQ Analysis</CardTitle>
        </div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Hydrating Regional Agronomic Factors...</p>
      </CardHeader>
      
      <CardContent className="p-8 space-y-8">
        <div className="space-y-6 text-sm">
          <div className="flex justify-between items-end">
             <span className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Asset Valuation</span>
             <span className="text-2xl font-black text-slate-900 tracking-tighter">₹{(property.price / 10000000 || 0).toFixed(2)}Cr</span>
          </div>
          
          <div className="bg-emerald-50 border-2 border-emerald-100 rounded-3xl p-6 shadow-inner relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform"><TrendingUp className="h-20 w-20" /></div>
            <p className="text-[10px] text-emerald-800 font-black uppercase tracking-widest mb-3">Est. Net Yield (Annual)</p>
            <p className="text-4xl font-black text-emerald-600 tracking-tighter leading-none">₹{(netProfit / 100000).toFixed(1)}L</p>
            <div className="flex items-center gap-2 mt-5 pt-5 border-t border-emerald-200/50">
               <Sparkles className="h-4 w-4 text-emerald-600" />
               <span className="text-[10px] font-black text-emerald-700 uppercase tracking-widest">Elite Agriculture Tier 1 Asset</span>
            </div>
          </div>

          {!showVisit ? (
            <div className="space-y-4 pt-4">
               <Button onClick={handleInquiry} disabled={loading} className="w-full h-18 bg-slate-950 hover:bg-slate-800 text-white font-black rounded-2xl shadow-xl shadow-slate-900/30 uppercase tracking-widest text-[11px] py-6 flex items-center justify-center gap-3">
                 {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <><ShieldCheck className="h-5 w-5 text-primary" /> Get Documentation Package</>}
               </Button>
               <button onClick={() => setShowVisit(true)} className="w-full h-14 font-black rounded-2xl border-2 border-slate-100 text-slate-900 uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors">
                 <Calendar className="h-4 w-4" /> Request Site Visit Matrix
               </button>
            </div>
          ) : (
            <div className="space-y-4 pt-4 animate-in slide-in-from-bottom-4 duration-500">
               <div className="space-y-2">
                 <label className="text-[10px] font-black uppercase text-slate-400 pl-1">Target Assessment Date</label>
                 <Input type="date" value={visitDate} onChange={e => setVisitDate(e.target.value)} className="h-14 border-2 border-slate-50 font-black rounded-xl bg-slate-50 focus:bg-white transition-all" />
               </div>
               <Button onClick={handleInquiry} disabled={loading || !visitDate} className="w-full h-16 bg-primary hover:bg-primary/90 text-white font-black rounded-2xl shadow-xl shadow-primary/20 uppercase tracking-widest text-[10px]">
                 {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Schedule Global Escort →"}
               </Button>
               <button onClick={() => setShowVisit(false)} className="w-full text-[9px] font-black uppercase text-slate-400 tracking-[0.2em] pt-2">Back to Pricing Analysis</button>
            </div>
          )}

          <div className="bg-slate-50 rounded-2xl p-4 flex gap-3 border border-slate-100">
             <Info className="h-5 w-5 text-slate-400 shrink-0" />
             <p className="text-[9px] text-slate-500 font-bold leading-relaxed uppercase">The data points above are regional averages. Documentation verified by TrueAcre Legal Council.</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
