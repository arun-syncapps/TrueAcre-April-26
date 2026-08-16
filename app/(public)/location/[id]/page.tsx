import { notFound } from "next/navigation";
import { 
  MapPin, ShieldCheck, TrendingUp, Info, 
  ArrowLeft, Globe, Map as MapIcon, Users, 
  BarChart3, Ruler, Droplet, Trees, Activity, 
  ChevronRight, Map as MapPlaceholderIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import PropertyCard from "@/components/PropertyCard";
import MapPreview from "@/components/MapPreview";
import Link from "next/link";
import prisma from "@/lib/prisma";
import { seedLocations, seedProperties } from "@/lib/seedData";

async function getLocation(slugOrId: string) {
  try {
    const loc = await prisma.location.findFirst({
      where: {
        OR: [
          { id: slugOrId },
          { slug: slugOrId }
        ]
      },
      include: {
        properties: {
          where: { listingStatus: "ACTIVE" },
          take: 6,
          include: { location: true }
        }
      }
    });
    if (loc) return loc;
  } catch (error) {
    console.warn("Database connection failed. Serving fallback location.");
  }

  const sL = seedLocations.find(l => l.id === slugOrId || l.slug === slugOrId);
  if (sL) {
    return {
      ...sL,
      properties: seedProperties
        .filter(p => p.locationId === sL.id)
        .slice(0, 6)
        .map(p => ({
          ...p,
          location: sL
        }))
    } as any;
  }
  return null;
}

export default async function LocationDetailPage({ params }: { params: { id: string } }) {
  const location = await getLocation(params.id);
  if (!location) notFound();

  const coords = { lat: location.lat, lng: location.lng };
  const verifiedCount = (location.properties || []).filter((p: any) => p.verificationStatus === "APPROVED").length;

  return (
    <div className="min-h-screen bg-white font-sans pb-24">
      <Navbar />
      
      {/* Cluster Header - Compact Pro */}
      <div className="relative h-[420px] bg-slate-900 overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 top-0 opacity-20 grayscale-[0.5] -z-10 bg-[url('https://images.unsplash.com/photo-1542601906990-b4d3fb75bb6d?q=80&w=2000')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 h-full flex flex-col justify-end pb-12">
            <Link href="/search" className="inline-flex items-center gap-2 text-primary font-bold text-[9px] uppercase mb-8 tracking-[0.4em] hover:opacity-70 transition-all italic leading-none">
               <ArrowLeft className="h-3.5 w-3.5" /> Market Discover Feed
            </Link>
            <div className="flex flex-wrap items-center gap-3 mb-6">
               <Badge className="bg-primary/20 backdrop-blur-md text-primary border-primary/40 py-1.5 px-4 font-black uppercase text-[9px] tracking-widest rounded-full border-0.5">District HUB Node</Badge>
               <Badge className="bg-emerald-600/20 text-emerald-400 border-[0.5px] border-emerald-500/20 py-1.5 px-4 font-black uppercase text-[9px] tracking-widest backdrop-blur-xl rounded-full">
                  <ShieldCheck className="h-3.5 w-3.5 mr-2 inline" /> {verifiedCount} Vetted Assets
               </Badge>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase italic leading-none">{location.name}</h1>
            <p className="text-xl text-slate-400 font-bold max-w-2xl mt-4 italic opacity-70 leading-none">{location.region || "District Cluster Node"}, {location.state || "Bharat Hub"}</p>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-12 gap-10 mt-12">
        <div className="lg:col-span-8 space-y-12">
          
          <section className="bg-slate-50/50 p-10 rounded-[2.5rem] border-[0.5px] border-slate-200/60 shadow-sm relative group overflow-hidden transition-all hover:bg-white hover:shadow-xl hover:border-slate-300">
             <div className="absolute top-0 right-0 p-16 opacity-5 group-hover:scale-125 transition-transform duration-1000"><Globe className="h-48 w-48 text-primary" /></div>
             <div className="relative z-10 space-y-8">
                <div className="flex items-center gap-3 border-b border-slate-50 pb-6 mb-4">
                  <h2 className="text-sm font-black text-slate-900 tracking-widest uppercase italic leading-none">Territorial Intelligence Memo</h2>
                </div>
                <p className="text-slate-600 text-[13px] font-medium italic leading-relaxed max-w-2xl">{location.description || "A strategic high-yield agricultural node localized within a critical growth infrastructure corridor with consistent performance nodes."}</p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6">
                   {[
                      { icon: BarChart3, label: "Price CAGR", value: "+12.4% YoY" },
                      { icon: MapIcon, label: "Volume Node", value: "4.2k Ac" },
                      { icon: Users, label: "Investors", value: "240+" },
                      { icon: ShieldCheck, label: "Trust Tier", value: "Elite" },
                   ].map((stat, i) => (
                      <div key={i} className="text-center group cursor-pointer border-r border-slate-100 last:border-0 hover:translate-y-[-4px] transition-transform">
                         <div className="h-8 w-8 bg-white border border-slate-100 rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:border-primary transition-colors">
                            <stat.icon className="h-4 w-4 text-primary opacity-30 group-hover:opacity-100 transition-opacity" />
                         </div>
                         <p className="text-[13px] font-black text-slate-900 tracking-tighter uppercase italic leading-none">{stat.value}</p>
                         <p className="text-[7px] font-bold text-slate-400 uppercase tracking-widest mt-1.5 opacity-50 leading-none">{stat.label}</p>
                      </div>
                   ))}
                </div>
             </div>
          </section>

          <section className="space-y-10">
             <div className="flex items-center justify-between border-b border-slate-50 pb-6">
                <h2 className="text-[11px] font-black text-slate-900 tracking-[0.4em] uppercase italic flex items-center gap-3">Nodal Inventory Protocol</h2>
                <p className="text-slate-400 font-bold uppercase text-[9px] tracking-widest opacity-40 italic">{location.properties?.length || 0} ASSETS LIVE</p>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {location.properties?.map((p: any) => (
                   <PropertyCard key={p.id} property={p} />
                ))}
             </div>
          </section>
        </div>

        <div className="lg:col-span-4 space-y-8">
           <div className="bg-slate-950 text-white rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-110 transition-transform duration-1000"><MapPin className="h-48 w-48 text-primary" /></div>
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-sm font-black italic uppercase tracking-widest text-primary leading-none">GIS Cluster HUB</h3>
                <Badge variant="outline" className="text-primary border-primary/20 text-[7px] uppercase tracking-widest h-4 px-2 font-bold leading-none">Vetted Perimeter</Badge>
              </div>
              <div className="w-full h-72 rounded-2xl bg-white/5 overflow-hidden mb-8 shadow-inner border border-white/5 relative">
                 <MapPreview properties={location.properties} center={coords} zoom={11} height="100%" />
                 <div className="absolute inset-0 pointer-events-none border-[0.5px] border-white/10 rounded-2xl" />
              </div>
              <p className="text-[8px] font-bold tracking-[0.4em] italic text-center uppercase opacity-50 leading-none">Spatial Intelligence Node Linked</p>
           </div>

           <div className="bg-white rounded-[2rem] p-8 border-[0.5px] border-slate-200/60 shadow-xl space-y-6 group hover:border-primary/20 transition-all">
              <div className="flex items-center gap-2 border-b border-slate-50 pb-4 mb-4">
                <Activity className="h-4 w-4 text-primary opacity-40" />
                <h3 className="text-[10px] font-bold text-slate-900 italic uppercase tracking-widest">Regional Analyst Memo</h3>
              </div>
              <p className="text-[12px] text-slate-500 font-medium italic leading-relaxed opacity-80">&quot;{location.name} is evolving into a key Agri-Hub node. The upcoming Highway infrastructure project is projected to increase capital velocity by 15-20% in verified nodes.&quot;</p>
              <div className="flex items-center gap-3 pt-6 border-t border-slate-50">
                 <div className="h-9 w-9 bg-slate-50 rounded-lg flex items-center justify-center border border-slate-100 text-slate-300 group-hover:border-primary transition-colors"><Users className="h-4 w-4" /></div>
                 <div>
                    <p className="text-[9px] font-black uppercase text-slate-900 italic leading-none">Regional Custodian</p>
                    <p className="text-[8px] font-bold uppercase text-primary tracking-[0.2em] mt-1 leading-none">Hub South node</p>
                 </div>
                 <Button variant="ghost" size="icon" className="h-8 w-8 ml-auto text-slate-300 hover:text-primary group-hover:translate-x-1 transition-all"><ChevronRight className="h-3.5 w-3.5" /></Button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
