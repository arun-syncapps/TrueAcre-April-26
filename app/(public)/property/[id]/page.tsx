import { notFound } from "next/navigation";
import { 
  MapPin, ShieldCheck, TrendingUp, Info, 
  ArrowLeft, Globe, Map, Users, 
  BarChart3, Ruler, Droplet, Trees, 
  Calendar, CheckCircle, Search, 
  Phone, Mail, Zap, ExternalLink, Activity
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import PropertyCard from "@/components/PropertyCard";
import MapPreview from "@/components/MapPreview";
import ReviewsSection from "@/components/ReviewsSection";
import Link from "next/link";
import prisma from "@/lib/prisma";
import { seedProperties, seedLocations } from "@/lib/seedData";

async function getProperty(id: string) {
  try {
    const property = await prisma.property.findUnique({
      where: { id },
      include: { location: true, owner: true, media: true }
    });
    if (property) return property;
  } catch (error) {
    console.warn("Database connection failed. Serving fallback asset.");
  }
  const sP = seedProperties.find(p => p.id === id);
  if (sP) {
    return {
      ...sP,
      location: seedLocations.find(l => l.id === sP.locationId),
      owner: { name: "Elite Agent • Ravi", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=128", id: "user-ravi" },
      media: [{ url: sP.image || "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600" }]
    } as any;
  }
  return null;
}

export default async function PropertyDetailPage({ params }: { params: { id: string } }) {
  const property = await getProperty(params.id);
  if (!property) notFound();

  const isVerified = property.verificationStatus === "APPROVED";
  const mapProps = [{ ...property, coordinates: { lat: property.centerLat, lng: property.centerLng } }];

  return (
    <div className="min-h-screen bg-white font-sans pb-24">
      <Navbar />

      <main className="max-w-[1400px] mx-auto px-6 pt-24">
        {/* Breadcrumb & Navigation Hub (Compact) */}
        <div className="flex items-center justify-between mb-6">
           <Link href="/search" className="inline-flex items-center gap-2 text-slate-400 font-bold text-[10px] uppercase tracking-widest hover:text-primary transition-all">
              <ArrowLeft className="h-4 w-4" /> Market Discovery Feed
           </Link>
           <div className="flex gap-2">
              <Button variant="ghost" className="h-9 px-4 text-slate-400 font-bold text-[10px] uppercase tracking-widest rounded-lg border border-slate-100/50 hover:bg-slate-50 transition-all">
                <ExternalLink className="h-3.5 w-3.5 mr-2" /> Export Node Intel
              </Button>
              <Button variant="ghost" className="h-9 w-9 text-slate-400 rounded-lg border border-slate-100/50 hover:bg-slate-50 transition-all">
                <Activity className="h-4 w-4" />
              </Button>
           </div>
        </div>

        {/* Airbnb-style Grid Gallery (Compact & Hybrid) */}
        <div className="grid grid-cols-4 grid-rows-2 gap-3 h-[450px] mb-8 rounded-2xl overflow-hidden shadow-xl border border-slate-200/50">
           <div className="col-span-2 row-span-2 relative group overflow-hidden">
              <img 
                src={property.media?.[0]?.url || property.image || "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200"} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                alt="Main asset" 
              />
              <div className="absolute top-6 left-6 flex gap-2">
                 <Badge className="bg-slate-900/80 backdrop-blur-md text-white border-white/20 py-1.5 px-4 font-black uppercase text-[10px] tracking-widest rounded-xl">{property.acreage} AC CLUSTER</Badge>
                 {isVerified && (
                   <Badge className="bg-emerald-500 text-white border-none py-1.5 px-4 font-black uppercase text-[10px] tracking-widest rounded-xl shadow-xl shadow-emerald-500/20">
                     <ShieldCheck className="h-4 w-4 mr-2" /> Vetted Node
                   </Badge>
                 )}
              </div>
           </div>
           {[1,2,3,4].map((i) => (
             <div key={i} className="relative group overflow-hidden">
                <img 
                  src={`https://images.unsplash.com/photo-${1500000000000 + i * 10000}?q=80&w=400`} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  alt="Gallery Detail" 
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                {i === 4 && (
                  <Button className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md text-slate-900 border-none font-bold uppercase text-[9px] tracking-widest rounded-lg flex gap-2 hover:bg-white active:scale-95 transition-all shadow-xl">
                    <Grid3X3 className="h-3.5 w-3.5" /> View Index (12)
                  </Button>
                )}
             </div>
           ))}
        </div>

        {/* Zillow/LinkedIn Content Node */}
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            
            {/* Asset Identity */}
            <div className="space-y-4 border-b border-slate-50 pb-8">
               <h1 className="text-3xl font-black text-slate-900 tracking-tighter leading-none italic uppercase">{property.title}</h1>
               <div className="flex flex-wrap items-center gap-6">
                  <div className="flex items-center gap-2 text-slate-400 font-bold uppercase tracking-widest text-[10px]">
                    <MapPin className="h-4 w-4 text-primary" /> {property.location?.name || "Market District Registry"}
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 font-bold uppercase tracking-widest text-[10px]">
                    <Activity className="h-4 w-4 text-primary" /> Institutional Class
                  </div>
               </div>
            </div>

            {/* LinkedIn Pro Spec Grid (Tight) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {[
                 { icon: Ruler, label: "Gross Tract", val: `${property.acreage} Acres` },
                 { icon: Droplet, label: "Soil Class", val: property.soilType || "Organic Red" },
                 { icon: Trees, label: "Water Node", val: property.waterSource || "Borewell 24/7" },
                 { icon: BarChart3, label: "Listing Age", val: "12 Days" },
               ].map((spec, i) => (
                 <div key={i} className="bg-slate-50/50 p-5 rounded-2xl border border-slate-100 flex flex-col items-center justify-center text-center group cursor-default transition-all hover:bg-white hover:shadow-sm">
                    <spec.icon className="h-5 w-5 text-primary mb-3 opacity-30 group-hover:opacity-100 transition-opacity" />
                    <span className="text-[14px] font-black text-slate-900 tracking-tight leading-none uppercase italic">{spec.val}</span>
                    <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-2 leading-none italic">{spec.label}</span>
                 </div>
               ))}
            </div>

            {/* Geographical Context Hub */}
            <section className="space-y-6">
               <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-3 border-l-4 border-primary pl-4 leading-none">Geospatial Audit Hub</h3>
               <div className="h-72 w-full rounded-2xl overflow-hidden border-[0.5px] border-slate-200 shadow-lg relative group">
                  <MapPreview properties={mapProps} center={{ lat: property.centerLat, lng: property.centerLng }} zoom={14} height="100%" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-3 rounded-xl border border-slate-100 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                     <p className="text-[8px] font-black uppercase text-slate-900 tracking-widest">Protocol Vetted Perimeter Mapping Active</p>
                  </div>
               </div>
            </section>

            {/* Analytical Memo (LinkedIn Style) */}
            <section className="space-y-6 bg-slate-50 p-8 rounded-[2rem] border border-slate-100/50">
               <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Project Analyst Memorandum</h3>
                  <Zap className="h-4 w-4 text-primary" />
               </div>
               <p className="text-xs text-slate-600 font-medium italic leading-relaxed first-letter:text-2xl first-letter:font-black first-letter:text-primary first-letter:mr-1 first-letter:float-left">{property.description || "Highly productive agricultural node located in a strategic growth cluster with clear title history and institutional-grade legal audit completion. Projected capital velocity for this region exceeds 12.4% Annual CAGR based on latest nodal data."}</p>
            </section>
          </div>

          {/* Zillow/LinkedIn Sticky Intelligence Sidebar (Compact & Sharp) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit">
            <Card className="rounded-[2rem] border-[0.5px] border-slate-200 shadow-2xl overflow-hidden bg-white group">
              <div className="bg-slate-900 p-6 text-white flex flex-col gap-4">
                 <div className="flex justify-between items-center mb-2">
                    <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5 font-bold uppercase text-[7px] tracking-widest rounded-md px-2 h-4">Asset Node: {property.id}</Badge>
                    <Info className="h-3 w-3 text-white/20" />
                 </div>
                 <div>
                    <h3 className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-1.5 opacity-80 italic">Market Independent Valuation</h3>
                    <p className="text-4xl font-black italic tracking-tighter leading-none">₹{(property.price / 10000000).toFixed(1)} <span className="text-[10px] uppercase not-italic opacity-40 ml-1">Cr</span></p>
                    <p className="text-[9px] font-bold text-emerald-400 mt-3 flex items-center gap-2 uppercase tracking-widest italic leading-none">+15% Projected CAGR Hub Velocity</p>
                 </div>
              </div>
              
              <CardContent className="p-6 space-y-6">
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-4">
                   <div className="flex justify-between items-center py-0.5">
                      <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Yield Intelligence</span>
                      <span className="text-[13px] font-black text-slate-900 italic tracking-tighter uppercase leading-none">₹7.8L / Yr</span>
                   </div>
                   <div className="flex justify-between items-center py-0.5">
                      <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Document Tier</span>
                      <span className="text-[11px] font-black text-emerald-600 italic tracking-tight uppercase leading-none">Elite (1/5)</span>
                   </div>
                   <div className="flex justify-between items-center py-0.5">
                      <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Nodal Risk Node</span>
                      <span className="text-[11px] font-black text-slate-900 italic tracking-tight uppercase leading-none">Low Factor</span>
                   </div>
                </div>

                <div className="space-y-3 pt-2">
                   <Button className="w-full h-12 bg-slate-900 hover:bg-primary text-white rounded-xl font-bold uppercase text-[10px] tracking-widest shadow-xl transition-all active:scale-95 flex gap-3">
                      <ShieldCheck className="h-4 w-4 text-primary" /> Request Legal Protocol
                   </Button>
                   <Button variant="outline" className="w-full h-12 border-slate-200 text-slate-900 hover:bg-slate-50 font-bold uppercase text-[10px] tracking-widest rounded-xl transition-all flex gap-3 group">
                      <Calendar className="h-4 w-4 text-slate-300 group-hover:text-primary transition-colors" /> Schedule Node Audit
                   </Button>
                </div>

                {/* Seller Identity Signature (Compact) */}
                <div className="pt-8 border-t border-slate-50">
                   <div className="flex items-center gap-4 group cursor-pointer hover:bg-slate-100/50 p-2 rounded-xl transition-all">
                      <div className="h-10 w-10 rounded-xl border border-slate-100 overflow-hidden shadow-sm">
                         <img src={property.owner?.image || "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=64"} alt="Ravi" className="w-full h-full object-cover" />
                      </div>
                      <div>
                         <p className="text-[10px] font-black text-slate-900 tracking-tighter italic uppercase leading-none">{property.owner?.name || "Admin Elite"}</p>
                         <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-1 italic opacity-60 leading-none">Certified Asset Custodian</p>
                      </div>
                      <Link href={`/user/${property.owner?.id}`} className="ml-auto">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-primary group-hover:translate-x-1 transition-all"><ChevronRight className="h-4 w-4" /></Button>
                      </Link>
                   </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

// Fixed missing import in code block
import { Grid3X3 } from "lucide-react";
