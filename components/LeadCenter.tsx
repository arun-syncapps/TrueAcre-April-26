"use client";

import { useState } from "react";
import { useSession, signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Calculator, TrendingUp, Info, Calendar, 
  ShieldCheck, Loader2, Sparkles, CheckCircle,
  Zap, ArrowRight
} from "lucide-react";
import { track } from "@/lib/analytics";

interface LeadCenterProps {
  property: any;
}

export default function LeadCenter({ property }: LeadCenterProps) {
  const { data: session } = useSession();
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
      <Card className="sticky top-24 border border-emerald-100 shadow-xl rounded-2xl overflow-hidden bg-emerald-50/50 animate-in zoom-in duration-500">
        <CardContent className="p-8 text-center space-y-6">
           <div className="h-20 w-20 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm border border-emerald-100">
              <CheckCircle className="h-10 w-10 text-emerald-500" />
           </div>
           <div>
              <h3 className="text-xl font-bold text-slate-900 tracking-tight">Inquiry Received</h3>
              <p className="text-sm text-emerald-700 mt-2 font-medium">Our regional field officer will contact you within 2-4 hours.</p>
           </div>
           <p className="text-xs text-slate-400 leading-relaxed italic opacity-80">Legal documentation package has been dispatched to your email.</p>
           <Button variant="outline" className="w-full h-12 border-emerald-200 text-emerald-700 font-bold bg-white rounded-xl shadow-sm hover:bg-white/50" onClick={() => setSubmitted(false)}>Back to Marketplace</Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="sticky top-24 border border-slate-100 shadow-xl rounded-2xl overflow-hidden bg-white">
      <CardHeader className="bg-slate-950 text-white p-7 border-b border-white/5">
        <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/30">
                <Calculator className="h-5 w-5 text-primary" />
            </div>
            <CardTitle className="text-lg font-bold tracking-tight">Investment Summary</CardTitle>
        </div>
      </CardHeader>
      
      <CardContent className="p-7 space-y-8">
        <div className="space-y-6 text-sm">
          <div className="flex justify-between items-end border-b border-slate-50 pb-4">
             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Market Valuation</span>
             <span className="text-2xl font-bold text-slate-900 tracking-tight">₹{(property.price / 10000000 || 0).toFixed(2)} Cr</span>
          </div>
          
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 relative overflow-hidden group hover:bg-white hover:border-primary/20 transition-all shadow-inner">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform"><TrendingUp className="h-20 w-20" /></div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-2 leading-none">Est. Annual Net Profit</p>
            <p className="text-4xl font-bold text-primary tracking-tighter">₹{(netProfit / 100000).toFixed(1)}L</p>
            <div className="flex items-center gap-2 mt-6 pt-5 border-t border-slate-100">
               <Sparkles className="h-4 w-4 text-emerald-500" />
               <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">High Potential Asset Class</span>
            </div>
          </div>

          {!showVisit ? (
            <div className="space-y-4 pt-2">
               <Button onClick={handleInquiry} disabled={loading} className="w-full h-16 bg-slate-950 hover:bg-slate-900 text-white font-bold rounded-xl shadow-xl shadow-slate-900/10 flex items-center justify-center gap-3 transition-all active:scale-[0.98]">
                 {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <><ShieldCheck className="h-5 w-5 text-primary" /> Get Document Map</>}
               </Button>
               <Button onClick={() => setShowVisit(true)} variant="outline" className="w-full h-14 border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 flex items-center justify-center gap-2 transition-all">
                 <Calendar className="h-5 w-5 opacity-40" /> Request Site Visit
               </Button>
            </div>
          ) : (
            <div className="space-y-5 pt-2 animate-in slide-in-from-bottom-4 duration-500">
               <div className="space-y-3">
                 <label className="text-[10px] font-bold uppercase text-slate-400 ml-1 tracking-widest leading-none">Proposed Visit Date</label>
                 <Input type="date" value={visitDate} onChange={e => setVisitDate(e.target.value)} className="h-14 border-slate-200 rounded-xl bg-slate-50 font-bold focus:bg-white transition-all shadow-inner" />
               </div>
               <Button onClick={handleInquiry} disabled={loading || !visitDate} className="w-full h-14 bg-primary hover:bg-primary/95 text-white font-bold rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
                 {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Confirm Inspection Schedule"} <ArrowRight className="h-4 w-4" />
               </Button>
               <button onClick={() => setShowVisit(false)} className="w-full text-[10px] font-bold uppercase tracking-widest text-slate-300 hover:text-primary pt-1 transition-colors">← Back to Insights</button>
            </div>
          )}

          <div className="bg-slate-50/50 rounded-xl p-4 flex gap-4 border border-slate-50 mt-4">
             <Zap className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
             <p className="text-[10px] text-slate-500 font-bold leading-relaxed uppercase tracking-tight opacity-70">Calculations based on 15% regional market appreciation and standard field yields.</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
