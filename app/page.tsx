import Navbar from "@/components/Navbar";
import PropertyCard from "@/components/PropertyCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  MapPin, ShieldCheck, TrendingUp, Users, Search, ArrowRight, 
  Leaf, Scale, Globe, Star, ChevronRight, Zap, Target
} from "lucide-react";
import Link from "next/link";
import prisma from "@/lib/prisma";

async function getHomePageData() {
  const featured = await prisma.property.findMany({
    where: { isFeatured: true, listingStatus: "ACTIVE" },
    take: 4,
    include: { location: true }
  });
  
  const stats = {
    totalValue: "₹450Cr+",
    users: "50,000+",
    verified: "12,000+",
    roi: "18%"
  };

  return { featured, stats };
}

export default async function HomePage() {
  const { featured, stats } = await getHomePageData();

  return (
    <div className="min-h-screen bg-white font-sans overflow-x-hidden">
      <Navbar />

      {/* Extreme Premium Hero */}
      <section className="relative min-h-[90vh] bg-slate-950 text-white flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000&auto=format&fit=crop" 
            alt="Farmland Panoramic" 
            className="w-full h-full object-cover opacity-30 scale-105" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-20 w-full">
          <div className="max-w-3xl space-y-8">
            <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 p-2 pr-6 rounded-full backdrop-blur-xl group cursor-pointer hover:bg-white/10 transition-all">
               <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                  <ShieldCheck className="h-4 w-4 text-white shadow-lg" />
               </div>
               <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em] text-slate-300">India&apos;s Highly-Vetted Agriculture Marketplace</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter uppercase italic">
              Digital <span className="text-primary not-italic">Territory</span> <br/> 
              Investment.
            </h1>

            <p className="text-lg md:text-2xl text-slate-400 font-medium leading-relaxed max-w-xl">
              100% legal audit trails. Every boundary polygon cross-referenced with Village FMB records. Join 50,000+ institution-grade investors.
            </p>

            <div className="flex flex-wrap gap-5 pt-4">
              <Link href="/search">
                <Button className="h-16 px-10 bg-primary hover:bg-primary/90 text-white text-[11px] font-black uppercase tracking-widest gap-3 shadow-2xl shadow-primary/30 rounded-2xl group transition-all">
                  Launch Asset Map <Search className="h-4 w-4 group-hover:scale-110 transition-transform" />
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" className="h-16 px-10 border-2 border-white/10 text-white hover:bg-white/5 text-[11px] font-black uppercase tracking-widest rounded-2xl backdrop-blur-lg">
                  Legal Thesis
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative Grid Lines */}
        <div className="absolute bottom-0 right-0 w-1/2 h-full opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(to right, #444 1px, transparent 1px), linear-gradient(to bottom, #444 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </section>

      {/* Pulse Stats Bar */}
      <section className="bg-white border-y border-slate-100"><div className="max-w-7xl mx-auto px-6 md:px-12 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { icon: ShieldCheck, label: "Trust Score", current: "98.2%", detail: "Avg Audit Accuracy" },
            { icon: Target, label: "Verified Plots", current: stats.verified, detail: "15yr Title Checked" },
            { icon: Users, label: "Active Buyers", current: stats.users, detail: "Global Investors" },
            { icon: TrendingUp, label: "Avg Yield", current: stats.roi, detail: "YoY Capital Growth" },
          ].map((item) => (
            <div key={item.label} className="group relative">
               <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-slate-50 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all p-3 shadow-sm border border-slate-100">
                     <item.icon className="h-full w-full text-primary group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-black text-slate-900 leading-none">{item.current}</p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-1">{item.label}</p>
                  </div>
               </div>
            </div>
          ))}
        </div>
      </div></section>

      {/* High ROI Opportunities */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-32">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
             <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                <Zap className="h-4 w-4" /> Strategic Portfolios
             </p>
             <h2 className="text-5xl font-black text-slate-900 tracking-tighter uppercase leading-[0.9]">Handpicked <br/> Asset Intelligence</h2>
          </div>
          <Link href="/search">
            <Button variant="ghost" className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-primary gap-2 h-12 border-b-2 border-transparent hover:border-primary px-0 rounded-none">
               Explore 全 Data Map <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
           {featured.length > 0 ? featured.map((p: any) => <PropertyCard key={p.id} property={p} />) : (
             <div className="col-span-full py-20 text-center opacity-30">
                <p className="text-sm font-black uppercase tracking-widest">Querying Global Asset Registry...</p>
             </div>
           )}
        </div>
      </section>

      {/* Institutional Grade Infrastructure */}
      <section className="bg-slate-50 py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 max-w-2xl mx-auto">
             <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">TrueAcre OS</p>
             <h2 className="text-5xl font-black text-slate-900 tracking-tighter uppercase leading-[0.9]">The Infrastructure of Land Sovereignty</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { step: "01", icon: Globe, title: "Precision GIS Discovery", desc: "Interactive satellite layer with real-time soil PH mapping and regional water-yield analytics." },
              { step: "02", icon: ShieldCheck, title: "15-Year Title Audit", desc: "Every plot undergoes a 12-point legal audit including link-document tracing and encumbrance clearing." },
              { step: "03", icon: Scale, title: "Frictionless Liquidity", desc: "Exit with confidence through our verified buyer network and institutional farmland auction system." },
            ].map((item) => (
              <div key={item.step} className="group p-10 bg-white rounded-[3rem] border-2 border-slate-100 hover:border-primary/20 transition-all hover:shadow-2xl">
                 <div className="flex items-center justify-between mb-8">
                   <div className="h-16 w-16 bg-slate-50 rounded-2.5xl flex items-center justify-center group-hover:bg-primary transition-colors">
                      <item.icon className="h-8 w-8 text-primary group-hover:text-white" />
                   </div>
                   <span className="text-4xl font-black text-slate-100 group-hover:text-primary transition-colors leading-none italic">{item.step}</span>
                 </div>
                 <h3 className="text-2xl font-black text-slate-900 mb-4 uppercase tracking-tight">{item.title}</h3>
                 <p className="text-slate-500 font-medium leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Layer */}
      <section className="relative overflow-hidden bg-primary py-32 px-6 md:px-12"><div className="relative z-10 max-w-7xl mx-auto text-center">
        <h2 className="text-5xl md:text-7xl font-black text-white leading-none tracking-tighter uppercase italic mb-8">Build your Land <span className="underline decoration-white/20">Legacy</span>.</h2>
        <p className="text-white/80 max-w-2xl mx-auto mb-12 text-lg font-medium">Join 50,000+ verified investors securing India&apos;s agricultural tomorrow.</p>
        <div className="flex flex-wrap justify-center gap-5">
           <Link href="/search"><Button className="h-20 px-12 bg-white text-primary hover:bg-slate-50 font-black uppercase text-xs tracking-widest shadow-2xl rounded-3xl gap-4 group">Start Map Search <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" /></Button></Link>
           <Link href="/register"><Button variant="outline" className="h-20 px-12 border-2 border-white/20 text-white hover:bg-white/10 font-black uppercase text-xs tracking-widest rounded-3xl backdrop-blur-lg">Join Exclusive Network</Button></Link>
        </div>
      </div>
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
      </section>

      <footer className="bg-slate-950 text-slate-500 py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-16 text-[11px] font-black uppercase tracking-widest">
           <div className="col-span-1 md:col-span-1">
              <Link href="/" className="flex items-center gap-2 text-white mb-8">
                 <MapPin className="h-6 w-6 text-primary" />
                 <span className="text-2xl font-black tracking-tighter italic">TrueAcre</span>
              </Link>
              <p className="leading-relaxed opacity-60 normal-case font-medium text-sm">India&apos;s sovereign platform for agricultural asset verification and institutional farmland investment.</p>
           </div>
           <div>
              <p className="text-white mb-6">Discovery OS</p>
              <div className="flex flex-col gap-3">
                 <Link href="/search" className="hover:text-primary">Global Map Search</Link>
                 <Link href="/locations" className="hover:text-primary">Regional Focus</Link>
                 <Link href="/invest-iq" className="hover:text-primary">Yield Analytics</Link>
              </div>
           </div>
           <div>
              <p className="text-white mb-6">Onboarding</p>
              <div className="flex flex-col gap-3">
                 <Link href="/post-property" className="hover:text-primary">List Sovereign Land</Link>
                 <Link href="/register?role=AGENT" className="hover:text-primary">Agent Accreditation</Link>
                 <Link href="/api/auth/signin" className="hover:text-primary">Investor Login</Link>
              </div>
           </div>
           <div>
              <p className="text-white mb-6">Mandates</p>
              <div className="flex flex-col gap-3">
                 <Link href="/about" className="hover:text-primary">Legal Framework</Link>
                 <Link href="/about" className="hover:text-primary">Privacy Protocol</Link>
                 <Link href="/contact" className="hover:text-primary">Direct Inquiries</Link>
              </div>
           </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/5 text-center text-[9px] font-black tracking-[0.3em] opacity-40">
           © 2026 TRUEACRE TECHNOLOGIES PVT. LTD. // DISRUPTING LAND SOVEREIGNTY.
        </div>
      </footer>
    </div>
  );
}
