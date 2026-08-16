import Navbar from "@/components/Navbar";
import PropertyCard from "@/components/PropertyCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ShieldCheck, Users, ArrowRight, 
  ChevronRight, Target, Globe, BarChart3,
  TrendingUp, Search, Droplets, Briefcase, 
  Mountain, Activity
} from "lucide-react";
import Link from "next/link";
import prisma from "@/lib/prisma";
import { seedProperties, seedLocations } from "@/lib/seedData";

async function getHomePageData() {
  try {
    const featured = await prisma.property.findMany({
      where: { isFeatured: true, listingStatus: "ACTIVE" },
      take: 4,
      include: { location: true }
    });
    if (featured && featured.length > 0) {
      return { featured };
    }
  } catch (error) {
    console.error("Database connection failed. Serving fallback assets.");
  }

  return { 
    featured: seedProperties.slice(0, 4).map(p => ({
      ...p,
      location: seedLocations.find(l => l.id === p.locationId)
    }))
  };
}

export default async function HomePage() {
  const { featured } = await getHomePageData();

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      {/* Hero Section - Compact Pro (Zillow/Airbnb Style) */}
      <section className="relative h-[550px] flex items-center bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000" 
            alt="Farmland Panoramic" 
            className="w-full h-full object-cover opacity-30 grayscale-[0.2]" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/10 to-slate-950/60" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex flex-col justify-center items-center text-center">
          <Badge className="bg-primary/20 backdrop-blur-md text-primary border-primary/20 px-4 py-1 rounded-full font-bold text-[9px] uppercase tracking-[0.25em] mb-6 border-0.5 shadow-sm">
             <ShieldCheck className="h-3 w-3 mr-2 inline" /> India's Most Trusted Marketplace
          </Badge>
          
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-none mb-6 max-w-3xl italic animate-in slide-in-from-bottom duration-700">
             India's Premiere <br /> 
             <span className="text-primary italic">Farmland Portfolio</span>.
          </h1>
          
          <p className="text-slate-300 text-xs md:text-sm max-w-xl font-medium tracking-tight mb-10 opacity-70 leading-relaxed italic">
            Institutional-grade agricultural lands with digital legal audit trails and precision GIS mapping. Secure your legacy today.
          </p>
          
          {/* Zillow-Style Integrated Search (Compact) */}
          <div className="w-full max-w-3xl bg-white shadow-2xl rounded-2xl p-2 flex flex-col md:flex-row gap-2 border-[0.5px] border-slate-200">
             <div className="flex-1 relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors">
                   <Search className="h-4 w-4" />
                </div>
                <input 
                  type="text" 
                  placeholder="Seach by District, Village, or PIN code..." 
                  className="w-full h-12 pl-12 pr-4 bg-slate-50 rounded-xl border-none text-slate-900 font-bold placeholder:text-slate-400 focus:ring-1 focus:ring-primary/20 transition-all text-[13px] outline-none"
                />
             </div>
             <Button className="h-12 px-8 bg-primary hover:bg-primary/90 text-white rounded-xl shadow-lg shadow-primary/10 flex gap-2 group transition-all">
                <span className="font-bold uppercase tracking-[0.1em] text-[10px]">Browse Inventory</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
             </Button>
          </div>
        </div>
      </section>

      {/* Airbnb-style Categories Bar (Compact & Sharp) */}
      <section className="bg-white border-b border-slate-100 sticky top-16 z-30 shadow-sm overflow-hidden h-16">
         <div className="max-w-7xl mx-auto px-6 h-full flex items-center gap-12 overflow-x-auto no-scrollbar scroll-smooth">
            {[
              { name: "Prime Clusters", icon: Globe, active: true },
              { name: "Seed Farms", icon: Droplets },
              { name: "Institutional", icon: Briefcase },
              { name: "Mountain View", icon: Mountain },
              { name: "River Front", icon: Mountain },
              { name: "Organic Plots", icon: Activity },
            ].map((cat, i) => (
              <button 
                key={i} 
                className={`flex flex-col items-center gap-1.5 min-w-max h-full justify-center border-b-[2px] transition-all pt-1 ${cat.active ? 'border-primary text-primary opacity-100' : 'border-transparent text-slate-400 opacity-60 hover:opacity-100'}`}
              >
                 <cat.icon className="h-4.5 w-4.5" />
                 <span className="text-[10px] font-bold uppercase tracking-[0.1em] leading-none pb-1">{cat.name}</span>
              </button>
            ))}
         </div>
      </section>

      {/* Market Intel Grid (Tight) */}
      <section className="bg-slate-50/50 py-12 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Assets Vetted", value: "₹450Cr+", icon: ShieldCheck },
            { label: "Active Buyers", value: "50k+", icon: Users },
            { label: "District Nodes", value: "24+", icon: Target },
            { label: "CAGR Growth", value: "12.4%", icon: TrendingUp },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center group cursor-pointer border-r border-slate-100 last:border-0 h-16 justify-center">
               <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 opacity-50 group-hover:opacity-100">{item.label}</p>
               <p className="text-xl font-black text-slate-900 tracking-tighter italic leading-none">{item.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Assets Discovery (Tight Grid) */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex justify-between items-end mb-12 border-b border-slate-50 pb-6">
          <div className="space-y-1">
             <h2 className="text-[9px] font-bold uppercase tracking-[0.3em] text-primary">Nodal Intelligence Feed</h2>
             <h3 className="text-2xl font-black text-slate-900 tracking-tight italic">Premium Regional Clusters</h3>
          </div>
          <Link href="/search" className="h-10 px-6 bg-slate-900 text-white rounded-lg font-bold text-[10px] uppercase tracking-widest flex items-center gap-3 hover:bg-primary transition-all shadow-md">
             View Marketplace Protocol <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
           {featured.map((p: any) => (
             <div key={p.id} className="transition-all duration-300 hover:translate-y-[-4px]">
               <PropertyCard property={p} />
             </div>
           ))}
        </div>
      </section>
      
      {/* Footer Nodes (Industrial LinkedIn Style) */}
      <footer className="bg-slate-950 text-slate-500 py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 text-[10px] font-bold uppercase tracking-[0.1em]">
           <div className="space-y-6">
              <Link href="/" className="flex items-center gap-2 text-white">
                 <ShieldCheck className="h-6 w-6 text-primary" />
                 <span className="text-xl font-black tracking-tighter italic">TrueAcre</span>
              </Link>
              <p className="opacity-50 leading-relaxed font-medium text-[10px] normal-case max-w-[200px]">Architected for high-fidelity agricultural transactions and legal verification.</p>
           </div>
           <div>
              <p className="text-white font-black mb-6 opacity-30">Network</p>
              <div className="flex flex-col gap-3">
                 <Link href="/search" className="hover:text-primary transition-colors">Marketplace Feed</Link>
                 <Link href="/locations" className="hover:text-primary transition-colors">Cluster Nodes</Link>
                 <Link href="/invest-iq" className="hover:text-primary transition-colors">Risk Intelligence</Link>
              </div>
           </div>
           <div>
              <p className="text-white font-black mb-6 opacity-30">Enterprise</p>
              <div className="flex flex-col gap-3">
                 <Link href="/about" className="hover:text-primary transition-colors">Methodology</Link>
                 <Link href="/contact" className="hover:text-primary transition-colors">Nodal Support</Link>
                 <Link href="/register" className="hover:text-primary transition-colors">Agent Onboarding</Link>
              </div>
           </div>
           <div>
              <p className="text-white font-black mb-6 opacity-30">HQ</p>
              <div className="flex flex-col gap-1 opacity-50 normal-case font-medium text-[10px]">
                 <p>Telangana Central Node</p>
                 <p>Jubilee Hills, Road No. 36</p>
                 <p className="text-primary font-bold italic mt-2">connect@trueacre.com</p>
              </div>
           </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 text-center text-[9px] font-bold tracking-[0.3em] uppercase opacity-20">
           © 2026 TRUEACRE. INSTRUMENTED FOR SCALE.
        </div>
      </footer>
    </div>
  );
}
