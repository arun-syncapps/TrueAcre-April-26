import { seedLocations, getLocationBySlug, getPropertiesByLocation, formatPrice, formatPricePerAcre as fmtPPA } from "@/lib/seedData";
import { notFound } from "next/navigation";
import PropertyCard from "@/components/PropertyCard";
import MapPreview from "@/components/MapPreview";
import ReviewsSection from "@/components/ReviewsSection";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, TrendingUp, Droplets, Mountain, Leaf, BarChart3, ArrowRight, Thermometer, Sprout, Zap, Globe, ShieldCheck, Activity, LineChart, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function LocationProfilePage({ params }: { params: { slug: string } }) {
  const location = getLocationBySlug(params.slug);
  if (!location) {
    const fallback = seedLocations.find(l => l.slug.includes(params.slug) || l.name.toLowerCase().includes(params.slug));
    if (!fallback) return notFound();
    return renderLocationPage(fallback);
  }
  return renderLocationPage(location);
}

function renderLocationPage(location: typeof seedLocations[0]) {
  const properties = getPropertiesByLocation(location.id);
  const allProperties = properties.length > 0 ? properties : [];
  const mapProperties = allProperties.map(p => ({ 
    ...p, 
    coordinates: { lat: p.centerLat, lng: p.centerLng }, 
    isTitleVerified: p.isTitleVerified 
  }));

  const priceHistory = [
    { year: "2020", price: location.avgPricePerAcre * 0.65 },
    { year: "2021", price: location.avgPricePerAcre * 0.72 },
    { year: "2022", price: location.avgPricePerAcre * 0.82 },
    { year: "2023", price: location.avgPricePerAcre * 0.9 },
    { year: "2024", price: location.avgPricePerAcre * 0.95 },
    { year: "2025", price: location.avgPricePerAcre },
  ];
  const maxPrice = Math.max(...priceHistory.map(p => p.price));

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-24 overflow-x-hidden">
      <Navbar />

      {/* Modern Market Intelligence Header */}
      <header className="relative bg-slate-900 text-white py-24 md:py-32 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0">
           <img 
             src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000&auto=format&fit=crop" 
             className="w-full h-full object-cover opacity-10 scale-105" 
             alt=""
           />
           <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
          <div className="max-w-3xl space-y-8">
             <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 p-2 pr-6 rounded-xl backdrop-blur-md mb-4 group cursor-default">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                   <Globe className="h-4 w-4 text-white" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-300 italic opacity-80">Regional Market Intelligence Node</span>
             </div>
             <h1 className="text-5xl md:text-8xl font-bold tracking-tighter leading-none">{location.name} <span className="text-primary italic">District</span></h1>
             <p className="text-xl md:text-2xl text-slate-400 font-medium max-w-2xl leading-relaxed italic border-l-4 border-primary pl-6">
               Leading agricultural zone in {location.state} with a focus on high-yield {location.dominantSoil.split('_')[0]} crops and clear title stability.
             </p>
             <div className="flex flex-wrap gap-2 mt-6">
               {location.topCrops.map(crop => (
                 <Badge key={crop} className="bg-white/10 text-white border-white/5 px-4 py-2 text-[10px] font-bold uppercase tracking-widest gap-2 backdrop-blur-md rounded-xl shadow-lg leading-none">
                    <Sprout className="h-3.5 w-3.5 text-primary" /> {crop}
                 </Badge>
               ))}
             </div>
          </div>
          
          <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl shrink-0 group hover:border-primary/40 border border-slate-100 transition-all duration-500 text-slate-900">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 italic flex items-center gap-2">
                <LineChart className="h-4 w-4 text-primary" /> Market Sentiment
             </p>
             <div className="flex items-baseline gap-2 group-hover:scale-105 transition-transform">
                <span className="text-6xl font-bold tracking-tighter italic">₹{location.avgPricePerAcre}L</span>
                <span className="text-xs font-bold uppercase text-slate-400">/ Acre Avg.</span>
             </div>
             <div className="flex items-center gap-2 mt-6 text-emerald-600 font-bold text-[11px] uppercase tracking-widest bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100 shadow-sm">
                <Activity className="h-4 w-4 animate-pulse stroke-[3]" /> +{location.yoyGrowthPct}% Capital Growth YoY
             </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 md:px-12 -mt-16 relative z-10 space-y-16 pb-32">
        {/* District Performance Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Mountain, label: "Soil Class", value: location.dominantSoil.replace("_", " "), sub: "High Fertility", color: "text-amber-600", bg: "bg-amber-50" },
            { icon: Droplets, label: "Avg. Water", value: `${location.avgWaterDepth} ft`, sub: location.avgWaterDepth < 150 ? "Excellent" : "Stable", color: "text-blue-600", bg: "bg-blue-50" },
            { icon: Thermometer, label: "Climate Zone", value: location.climate.split(",")[0], sub: location.climate.split(",")[1]?.trim() || "", color: "text-rose-600", bg: "bg-rose-50" },
            { icon: ShieldCheck, label: "Vetting Status", value: "Regional Clear", sub: "Audit Protocol Met", color: "text-emerald-600", bg: "bg-emerald-50" },
          ].map((stat) => (
            <Card key={stat.label} className="border-slate-200 shadow-xl rounded-[2.5rem] hover:shadow-2xl transition-all group overflow-hidden bg-white">
              <CardContent className="p-8">
                <div className={`h-12 w-12 rounded-xl ${stat.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner`}>
                   <stat.icon className={`h-5 w-5 ${stat.color} stroke-[2.5]`} />
                </div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 opacity-60 leading-none">{stat.label}</p>
                <p className="text-xl font-bold text-slate-900 tracking-tight uppercase leading-none">{stat.value}</p>
                <p className={`text-[10px] font-bold uppercase mt-3 tracking-widest ${stat.color} italic leading-none`}>{stat.sub}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8 space-y-16">
                {/* Appreciation Chart Refined */}
                <Card className="border border-slate-200 shadow-sm rounded-[3rem] overflow-hidden bg-white">
                  <div className="p-10 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                     <h3 className="text-xl font-bold flex items-center gap-3 text-slate-900 tracking-tight leading-none italic uppercase">
                        <TrendingUp className="h-5 w-5 text-emerald-500" /> Capital Growth Analytics
                     </h3>
                     <Badge variant="outline" className="text-[10px] font-bold uppercase tracking-widest border-slate-200 text-slate-400 opacity-60">District Performance Monitor</Badge>
                  </div>
                  <CardContent className="p-10 md:p-14">
                    <div className="flex items-end gap-6 h-72">
                      {priceHistory.map((entry) => (
                        <div key={entry.year} className="flex-1 flex flex-col items-center gap-4 group cursor-pointer">
                          <span className="text-[10px] font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity tracking-widest mb-2 font-mono">₹{entry.price.toFixed(1)}L</span>
                          <div className="w-full bg-slate-50/80 rounded-2xl relative overflow-hidden h-full flex flex-col justify-end shadow-inner border border-slate-100">
                            <div className="w-full bg-primary/20 relative group-hover:bg-primary/40 transition-all duration-500" style={{ height: `${(entry.price / maxPrice) * 100}%` }}>
                              <div className="absolute inset-x-0 top-0 h-1.5 bg-primary shadow-lg shadow-primary/30" />
                            </div>
                          </div>
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] group-hover:text-primary transition-colors mt-2">{entry.year}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-14 p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-5 transition-transform hover:scale-[1.02]">
                       <ShieldCheck className="h-7 w-7 text-emerald-500" />
                       <p className="text-[11px] text-slate-500 font-bold uppercase tracking-tight leading-relaxed italic">
                         Regional market benchmarking indicates consistent <span className="text-slate-900 font-black">{location.yoyGrowthPct}% CAGR</span> performance across strategic agricultural tracts.
                       </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Vetted Inventory Feed */}
                <section className="space-y-10">
                   <div className="flex items-end justify-between border-b border-slate-100 pb-6">
                      <div className="space-y-1">
                         <h2 className="text-3xl font-bold text-slate-900 tracking-tighter uppercase italic leading-none">Regional Inventory</h2>
                         <p className="text-xs font-bold text-slate-400 uppercase tracking-widest italic opacity-60">Verified Listings with Clear Titles</p>
                      </div>
                      <Link href="/search">
                         <Button variant="outline" className="text-[11px] font-bold uppercase tracking-widest text-slate-500 hover:text-primary hover:border-primary gap-3 border-2 border-slate-100 px-6 h-12 rounded-xl transition-all shadow-sm">
                            Expanse discovery Map <ArrowRight className="h-4 w-4" />
                         </Button>
                      </Link>
                   </div>
                   {allProperties.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {allProperties.map(prop => <PropertyCard key={prop.id} property={prop as any} />)}
                    </div>
                   ) : (
                    <Card className="rounded-[3rem] border-4 border-dashed border-slate-100 bg-slate-50/50"><CardContent className="p-24 text-center space-y-8">
                        <Globe className="h-20 w-20 mx-auto text-slate-200 animate-pulse" />
                        <div className="space-y-2">
                           <p className="text-2xl font-bold text-slate-900 tracking-tight uppercase italic">No Active Regional Listings</p>
                           <p className="text-xs text-slate-400 font-bold uppercase tracking-widest max-w-[280px] mx-auto italic leading-relaxed">System is currently scanning for new high-trust agricultural inventory in {location.name}.</p>
                        </div>
                        <Link href="/post-property"><Button className="mt-8 h-16 px-12 bg-slate-950 text-white font-bold text-xs uppercase tracking-widest rounded-2xl shadow-xl transition-all hover:scale-105 active:scale-95">Initialize Regional Listing</Button></Link>
                    </CardContent></Card>
                   )}
                </section>
            </div>

            <div className="lg:col-span-4 space-y-12">
                {/* Geospatial Perimeter Hub Refined */}
                <Card className="border border-slate-200 shadow-xl rounded-[3rem] overflow-hidden bg-white group transition-all h-[600px] flex flex-col">
                  <div className="p-10 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                     <h3 className="text-lg font-bold uppercase tracking-widest text-slate-900 flex items-center gap-3">
                        <MapPin className="h-5 w-5 text-primary" /> Region Expanse
                     </h3>
                     <Badge className="bg-slate-900 text-white border-none text-[9px] font-bold px-3 py-1 rounded-lg">High Precision</Badge>
                  </div>
                  <div className="flex-1 w-full bg-slate-900 relative">
                     <MapPreview
                       properties={mapProperties as any}
                       center={{ lat: location.centerLat, lng: location.centerLng }}
                       zoom={10}
                     />
                     <div className="absolute bottom-10 left-8 right-8 bg-slate-950/95 backdrop-blur-3xl p-8 rounded-[2.5rem] border border-white/10 shadow-2xl relative overflow-hidden group/box">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover/box:opacity-100 transition-opacity" />
                        <div className="relative z-10 space-y-4">
                           <div className="flex items-center gap-3">
                              <Zap className="h-4 w-4 fill-primary text-primary" />
                              <span className="text-[10px] font-bold uppercase text-primary tracking-widest italic opacity-70">Territorial GIS Lock</span>
                           </div>
                           <p className="text-xl font-bold text-white italic tracking-tighter leading-none">{location.name} District</p>
                           <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest italic opacity-60 leading-none">{allProperties.length} ACTIVE CLUSTERS TRACKED</p>
                        </div>
                     </div>
                  </div>
                </Card>

                {/* Regional Strategic Trust Index */}
                <Card className="bg-slate-950 text-white rounded-[3rem] border-none shadow-2xl overflow-hidden group p-12 relative flex flex-col min-h-[500px] justify-between">
                   <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-[size:30px_30px]" />
                   <div className="relative z-10 flex flex-col items-center text-center space-y-8 h-full justify-center">
                      <div className="h-24 w-24 rounded-[2rem] bg-primary flex items-center justify-center mb-4 transition-all group-hover:scale-110 shadow-2xl shadow-primary/30 border-4 border-white/10">
                         <ShieldCheck className="h-10 w-10 text-white stroke-[2.5]" />
                      </div>
                      <div className="space-y-4">
                         <h3 className="text-4xl font-bold tracking-tighter uppercase italic leading-none">{location.name} Trust <br />Index</h3>
                         <p className="text-sm text-slate-400 font-medium leading-relaxed italic max-w-[240px] mx-auto opacity-70 tracking-tight">
                           Asset transparency within the regional perimeter is monitored via a 14-point title verification cycle across 15 years of EC links.
                         </p>
                      </div>
                      <Button className="w-full h-16 bg-white/5 hover:bg-white/10 text-white border-2 border-white/10 text-[11px] font-bold uppercase tracking-[0.2em] rounded-2xl transition-all shadow-xl group/btn overflow-hidden">
                         <span className="relative z-10 flex items-center justify-center gap-3">Request Market Analytics <ChevronRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" /></span>
                      </Button>
                   </div>
                </Card>

                <ReviewsSection targetType="LOCATION" targetId={location.id} initialReviews={[]} />
            </div>
        </div>
      </main>
    </div>
  );
}
