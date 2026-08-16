"use client";

import { useState } from "react";
import RBACWrapper from "@/components/auth/RBACWrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  MapPin, Droplet, ShieldCheck, Upload, 
  Map, TrendingUp, Info, ArrowRight, ArrowLeft,
  Activity, Globe, Zap
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";

export default function PostPropertyPage() {
  const [step, setStep] = useState(1);

  return (
    <RBACWrapper allowedRoles={["SELLER", "AGENT", "CORPORATE_INVESTOR"]}>
      <div className="min-h-screen bg-white font-sans pb-20">
        <Navbar />
        
        {/* Post Property Header (Compact) */}
        <div className="bg-slate-900 pt-32 pb-12 px-6 overflow-hidden relative">
           <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-[size:20px_20px]" />
           <div className="max-w-[1400px] mx-auto relative z-10 text-center space-y-4">
              <Badge className="bg-primary/20 backdrop-blur-md text-primary border-primary/20 py-1 px-4 font-bold uppercase text-[9px] tracking-[0.2em] rounded-full border-0.5">Asset Registry Initializer</Badge>
              <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter italic uppercase leading-none">List Your <span className="text-primary">Farmland Node</span></h1>
              <p className="text-[10px] md:text-xs text-slate-400 font-bold uppercase tracking-[0.3em] max-w-xl mx-auto italic opacity-50">Follow the institutional vetting protocol to list your asset.</p>
           </div>
        </div>

        <div className="max-w-3xl mx-auto px-6 mt-12">
          {/* Progress Architecture (Tight) */}
          <div className="mb-10 flex items-center justify-between gap-6 overflow-x-auto no-scrollbar pb-2">
            {[
              { s: 1, label: "Asset Identity" },
              { s: 2, label: "GIS Mapping" },
              { s: 3, label: "Legal Audit" }
            ].map((item) => (
              <div key={item.s} className="flex items-center gap-3 shrink-0">
                <div className={`h-8 w-8 rounded-lg flex items-center justify-center font-black text-[11px] transition-all border-0.5 ${step >= item.s ? 'bg-primary text-white border-primary shadow-xl shadow-primary/10' : 'bg-slate-50 text-slate-300 border-slate-100'}`}>
                  0{item.s}
                </div>
                <div className="flex flex-col">
                  <span className={`text-[10px] font-black uppercase tracking-widest leading-none ${step >= item.s ? 'text-slate-900' : 'text-slate-300 opacity-60'}`}>{item.label}</span>
                  {item.s < 3 && <div className={`h-1 w-8 rounded-full mt-1.5 ${step > item.s ? 'bg-primary' : 'bg-slate-100'}`} />}
                </div>
              </div>
            ))}
          </div>

          <Card className="border-[0.5px] border-slate-200/60 shadow-2xl rounded-[2.5rem] overflow-hidden bg-white group">
            <CardContent className="p-8 md:p-12">
              {step === 1 && (
                <div className="space-y-8 animate-in slide-in-from-bottom duration-500">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none ml-1">Tract Title Profile</label>
                       <Input placeholder="e.g. 12 Acre Organic Node" className="h-12 border-slate-100 bg-slate-50/50 rounded-xl font-bold text-[13px] italic placeholder:text-slate-200" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none ml-1">Reserve Liquidity (₹)</label>
                       <Input placeholder="e.g. 15000000" type="number" className="h-12 border-slate-100 bg-slate-50/50 rounded-xl font-bold text-[13px] italic placeholder:text-slate-200" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none ml-1">Asset Memorandum Memorandum</label>
                    <Textarea placeholder="Share details about soil class, link documents, and nodal connectivity..." className="min-h-[140px] border-slate-100 bg-slate-50/50 rounded-xl font-medium text-[13px] p-4 italic placeholder:text-slate-200" />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-8 animate-in slide-in-from-bottom duration-500">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none ml-1">State Hub</label>
                       <Input placeholder="Telangana Hub" className="h-12 border-slate-100 bg-slate-50/50 rounded-xl font-bold text-[13px] italic placeholder:text-slate-200" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none ml-1">Regional Node</label>
                       <Input placeholder="Vikarabad Node" className="h-12 border-slate-100 bg-slate-50/50 rounded-xl font-bold text-[13px] italic placeholder:text-slate-200" />
                    </div>
                  </div>
                  <div className="p-10 border-2 border-dashed border-slate-100 rounded-3xl text-center bg-slate-50/50 group/upload hover:border-primary/40 hover:bg-white transition-all cursor-pointer">
                    <div className="h-16 w-16 rounded-2xl bg-white shadow-xl border border-slate-50 flex items-center justify-center mx-auto mb-6 group-hover/upload:scale-110 transition-all">
                      <MapPin className="h-8 w-8 text-slate-200 group-hover/upload:text-primary transition-colors" />
                    </div>
                    <p className="text-sm font-black text-slate-900 mb-1 uppercase tracking-tight italic">Inject KML or GPS Matrix</p>
                    <p className="text-[10px] text-slate-400 px-12 leading-relaxed opacity-60">Architect boundaries for spatial GIS vetting protocol.</p>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-8 animate-in slide-in-from-bottom duration-500">
                  <div className="bg-slate-900 p-6 rounded-2xl border-[0.5px] border-white/10 flex items-start gap-5 mb-4 shadow-2xl group shadow-primary/5">
                     <ShieldCheck className="h-8 w-8 text-primary opacity-40 group-hover:opacity-100 transition-opacity shrink-0" />
                     <div className="space-y-1">
                        <p className="font-black text-white italic tracking-tight leading-none uppercase">Legal Protocol Ready</p>
                        <p className="text-[10px] text-slate-400 font-medium italic leading-relaxed opacity-60">Nodal legal team will execute title audit within 48 registry hours following completion.</p>
                     </div>
                  </div>
                  <div className="p-16 text-center border-2 border-dashed border-slate-100 rounded-3xl bg-slate-50/30 group/img hover:bg-white hover:border-primary/40 transition-all cursor-pointer">
                     <Upload className="h-10 w-10 text-slate-200 mx-auto mb-4 group-hover/img:text-primary group-hover/img:animate-bounce transition-all" />
                     <p className="font-black text-slate-900 italic tracking-tighter uppercase leading-none">Drop Asset Optics Here</p>
                     <p className="text-[10px] text-slate-400 mt-2 opacity-60 uppercase tracking-widest font-bold">Precision shots increase engagement +300%</p>
                  </div>
                </div>
              )}

              <div className="flex justify-between mt-12 pt-8 border-t border-slate-50 items-center">
                <Button 
                  variant="ghost" 
                  className={`h-11 px-8 font-black uppercase text-[10px] tracking-widest text-slate-300 hover:text-slate-900 transition-all ${step === 1 ? 'opacity-0 pointer-events-none' : ''}`}
                  onClick={() => setStep(s => s - 1)}
                >
                  <ArrowLeft className="h-4 w-4 mr-2" /> Prev Protocol
                </Button>
                <Button 
                  className="h-12 px-10 bg-slate-900 hover:bg-primary text-white font-black uppercase text-[10px] tracking-[0.2em] gap-3 rounded-xl shadow-xl transition-all active:scale-95 group"
                  onClick={() => step < 3 ? setStep(s => s + 1) : null}
                >
                  {step === 3 ? 'Execute Publication' : 'Initialize Next Node'} <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </CardContent>
          </Card>
          
          <div className="mt-8 flex items-center justify-center gap-3 text-slate-300">
             <div className="h-[0.5px] w-8 bg-slate-100" />
             <p className="text-[9px] font-bold uppercase tracking-[0.4em] opacity-40 italic">Institutional Asset Registry Active</p>
             <div className="h-[0.5px] w-8 bg-slate-100" />
          </div>
        </div>
      </div>
    </RBACWrapper>
  );
}
// Fixed import capitalization for Grid3X3 etc not needed here
