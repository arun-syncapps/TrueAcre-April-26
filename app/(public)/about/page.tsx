import Navbar from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Globe, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />
      
      {/* Hero Section - Compact Pro */}
      <section className="relative h-[480px] flex items-center bg-slate-900 overflow-hidden text-center">
        <div className="absolute inset-0 opacity-20 grayscale-[0.5]">
          <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-transparent to-slate-950/60" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <Badge className="bg-primary/20 backdrop-blur-md text-primary border-primary/20 mb-6 py-1 px-4 font-bold uppercase text-[9px] tracking-[0.2em] rounded-full border-0.5">Architected for Trust</Badge>
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-none mb-6 italic">
            The Future of <br/> <span className="text-primary italic">Farmland Portfolio</span>.
          </h1>
          <p className="text-xs md:text-sm text-slate-300 font-medium leading-relaxed max-w-xl mx-auto italic opacity-70">
            Connecting institutional investors with 100% verified agricultural clusters through rigorous legal audit trails and GIS precision.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-10">
             <Link href="/search"><Button className="h-12 px-10 bg-primary font-bold uppercase text-[10px] tracking-widest rounded-xl shadow-xl shadow-primary/20 flex gap-2">Market Discovery <ArrowRight className="h-4 w-4" /></Button></Link>
             <Link href="/contact"><Button variant="outline" className="h-12 px-10 font-bold uppercase text-[10px] tracking-widest border border-white/20 text-white hover:bg-white/5 rounded-xl">Contact Node</Button></Link>
          </div>
        </div>
      </section>

      {/* Mission Section (Tightened) */}
      <section className="py-20 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
         <div className="space-y-6">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary">Nodal Mission</h2>
            <h3 className="text-3xl font-black text-slate-900 tracking-tighter italic uppercase leading-none">Solving the Trust Deficit</h3>
            <p className="text-slate-500 text-sm leading-relaxed font-medium italic opacity-80 max-w-lg">
              TrueAcre was founded to solve the trust deficit in Bharat&apos;s farmland market. By integrating legacy village records with satellite GIS mapping and professional legal auditing, we create a transparent gateway for secure land investment.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
               {[
                 { label: "Assets Vetted", value: "₹450Cr+" },
                 { label: "Active Investors", value: "50,000+" },
               ].map((stat, i) => (
                 <div key={i} className="border-l-4 border-slate-100 pl-4 group hover:border-primary transition-colors">
                    <p className="text-2xl font-black text-slate-900 italic tracking-tighter">{stat.value}</p>
                    <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400 mt-1 opacity-60 leading-none">{stat.label}</p>
                 </div>
               ))}
            </div>
         </div>
         <div className="relative group">
            <div className="absolute inset-0 bg-primary/10 rounded-3xl translate-x-3 translate-y-3 -z-10 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
            <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb75bb6d?q=80&w=1200" alt="Farmland Audit" className="relative z-10 rounded-2xl shadow-2xl border-[0.5px] border-slate-200 grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700 aspect-[4/3] object-cover" />
         </div>
      </section>

      {/* Protocol Section (Sharp & LinkedIn Pro) */}
      <section className="bg-slate-50/50 py-20 border-y border-slate-100">
         <div className="max-w-7xl mx-auto px-6">
            <div className="text-center space-y-4 mb-16">
               <h3 className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary">Verification Core</h3>
               <h4 className="text-3xl font-black text-slate-900 tracking-tighter italic uppercase leading-none">The Trust Framework</h4>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
               {[
                 { icon: ShieldCheck, title: "Title Verification", desc: "15-year historical title search tracing link documents and verifying encumbrance status." },
                 { icon: Globe, title: "Boundary Audit", desc: "Every boundary is cross-referenced with Village FMB records and satellite imagery." },
                 { icon: Users, title: "Field Expertise", desc: "On-ground regional teams verify every physical attribute before any asset is listed." },
               ].map((item, i) => (
                 <div key={i} className="p-8 border-[0.5px] border-slate-200/60 rounded-2xl bg-white hover:shadow-xl transition-all group">
                    <div className="h-10 w-10 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center mb-6 group-hover:border-primary transition-colors">
                       <item.icon className="h-5 w-5 text-primary opacity-30 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <h4 className="text-sm font-black text-slate-900 mb-3 uppercase tracking-tight italic">{item.title}</h4>
                    <p className="text-slate-500 font-medium text-[11px] leading-relaxed italic opacity-70 group-hover:opacity-100 transition-opacity">{item.desc}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
}
