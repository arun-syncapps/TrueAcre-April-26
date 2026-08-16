"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import FilterBar from "@/components/FilterBar";
import PropertyCard from "@/components/PropertyCard";
import MapPreview from "@/components/MapPreview";
import { 
  ShieldCheck, Loader2, AlertCircle, MapPin, 
  Settings, Globe, Mountain, Briefcase, Droplets,
  SlidersHorizontal, Map as MapIcon, List, 
  User, TrendingUp, Info, Bookmark, 
  ChevronRight, Search, Zap, Activity
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { track, EVENTS } from "@/lib/analytics";
import Link from "next/link";

export default function SearchPage() {
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [viewMode, setViewMode] = useState<"SPLIT" | "FEED" | "MAP">("SPLIT");

  useEffect(() => {
    async function fetchProperties() {
      try {
        setLoading(true);
        const res = await fetch("/api/properties");
        if (!res.ok) throw new Error("Failed to fetch listings");
        const data = await res.json();
        setProperties(data);
        track("search_completed" as any, { count: data.length });
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProperties();
  }, []);

  const verifiedCount = properties.filter(p => p.verificationStatus === "APPROVED").length;
  
  const mapProperties = properties.map(p => ({
    ...p,
    coordinates: { lat: p.centerLat, lng: p.centerLng },
    isTitleVerified: p.verificationStatus === "APPROVED",
  }));

  const stats = [
    { name: "Verified Assets", val: verifiedCount.toString(), icon: ShieldCheck },
    { name: "Market Velocity", val: "+12.4%", icon: TrendingUp },
    { name: "Active Capital", val: "₹420Cr", icon: Activity },
  ];

  return (
    <div className="min-h-screen bg-white font-sans flex flex-col relative overflow-hidden">
      <Navbar />
      
      {/* Category Discovery Bar (Airbnb Compact Style) */}
      <header className="bg-white border-b border-slate-100 pt-16 overflow-hidden sticky top-0 z-30 shadow-sm transition-all h-[120px]">
        <div className="max-w-[1800px] mx-auto px-6 h-full flex items-center justify-between">
           <div className="flex items-center gap-10 h-full overflow-x-auto no-scrollbar scroll-smooth">
              {[
                { name: "Prime Clusters", icon: Globe, active: true },
                { name: "Consolidated Tracts", icon: Mountain },
                { name: "Yield Specialists", icon: Briefcase },
                { name: "Organic Plots", icon: Droplets },
                { name: "Elite Listings", icon: ShieldCheck },
              ].map((cat, i) => (
                <button 
                  key={i} 
                  className={`flex flex-col items-center gap-1.5 h-full justify-center min-w-max border-b-[2px] transition-all ${cat.active ? 'border-primary text-primary' : 'border-transparent text-slate-400 hover:text-slate-900'}`}
                >
                   <cat.icon className="h-4.5 w-4.5" />
                   <span className="text-[10px] font-bold uppercase tracking-[0.1em] leading-none pb-1">{cat.name}</span>
                </button>
              ))}
           </div>
           
           <div className="hidden lg:flex items-center gap-4 ml-8">
              <div className="flex bg-slate-100/60 p-0.5 rounded-lg border border-slate-200/50">
                 <button 
                   onClick={() => setViewMode("SPLIT")}
                   className={`h-7 px-3 rounded-md text-[9px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${viewMode === "SPLIT" ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                 >
                    <List className="h-3 w-3" /> Split
                 </button>
                 <button 
                   onClick={() => setViewMode("FEED")}
                   className={`h-7 px-3 rounded-md text-[9px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${viewMode === "FEED" ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                 >
                    <List className="h-3 w-3" /> Feed
                 </button>
              </div>
              <Button variant="outline" className="h-8 rounded-lg px-4 text-[9px] font-bold uppercase tracking-widest gap-2 border-slate-200 hover:bg-slate-50 transition-all">
                <SlidersHorizontal className="h-3.5 w-3.5" /> Intelligence Filters
              </Button>
           </div>
        </div>
      </header>

      {/* Main Content Area: Split View (Zillow UX Compact) */}
      <div className="flex flex-1 overflow-hidden h-[calc(100vh-120px)]">
        
        {/* Left Side: Scrollable Feed */}
        <div className={`transition-all duration-300 overflow-y-auto custom-scrollbar bg-white ${viewMode === "FEED" ? 'w-full px-12 pb-24' : viewMode === "SPLIT" ? 'w-full lg:w-[48%] px-5 pb-20 border-r border-slate-100' : 'hidden'}`}>
           <div className={`mx-auto space-y-8 pt-6 ${viewMode === "FEED" ? 'max-w-7xl' : 'max-w-4xl'}`}>
              
              {/* Institutional Market Stats (Tight) */}
              <div className="grid grid-cols-3 gap-3">
                 {stats.map((s, i) => (
                   <div key={i} className="rounded-xl border border-slate-100 bg-slate-50/30 p-3 h-16 flex flex-col items-center justify-center text-center group cursor-pointer hover:bg-slate-900 transition-all active:scale-95">
                      <p className="text-[14px] font-black text-slate-900 group-hover:text-white tracking-tighter italic leading-none">{s.val}</p>
                      <p className="text-[8px] font-bold text-slate-400 group-hover:text-slate-500 uppercase tracking-[0.15em] mt-1.5 leading-none">{s.name}</p>
                   </div>
                 ))}
              </div>

              {/* Feed Header Logic */}
              <div className="space-y-6">
                 <div className="flex items-center justify-between border-b border-slate-50 pb-4">
                    <div className="space-y-0.5">
                       <h2 className="text-[11px] font-black text-slate-900 tracking-[0.2em] uppercase italic flex items-center gap-2 leading-none">
                          <Activity className="h-3.5 w-3.5 text-primary" /> Active Regional Clusters
                       </h2>
                       <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest opacity-60 leading-none italic">Verified Registry protocol active</p>
                    </div>
                    <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5 font-bold uppercase text-[8px] tracking-widest rounded-md px-2.5 h-6">{properties.length} Results</Badge>
                 </div>
                 
                 {loading ? (
                    <div className="flex flex-col items-center justify-center py-24 bg-slate-50/30 rounded-2xl border border-dashed border-slate-100 animate-in fade-in">
                       <Loader2 className="h-8 w-8 animate-spin text-primary opacity-20 mb-4" />
                       <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest animate-pulse">Syncing Protocols...</p>
                    </div>
                 ) : properties.length === 0 ? (
                    <div className="py-24 text-center rounded-2xl border-2 border-dashed border-slate-50 flex flex-col items-center">
                       <Search className="h-10 w-10 text-slate-100 mb-4" />
                       <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest italic max-w-[200px] leading-relaxed">No clusters detected in this node.</p>
                       <Button variant="ghost" className="mt-4 text-[9px] font-bold uppercase tracking-widest text-primary h-8 hover:bg-primary/5">Reset Context</Button>
                    </div>
                 ) : (
                    <div className={`grid gap-4 ${viewMode === "FEED" ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 md:grid-cols-2'}`}>
                       {properties.map((property) => (
                         <div key={property.id}>
                            <PropertyCard property={property} />
                         </div>
                       ))}
                    </div>
                 )}
              </div>
           </div>
        </div>

        {/* Right Side: High-Resolution Geospatial Mapping (Zillow UX Compact) */}
        <div className={`transition-all duration-700 bg-slate-50 relative group overflow-hidden ${viewMode === "SPLIT" ? 'lg:block lg:w-[52%]' : 'hidden'}`}>
           <MapPreview properties={mapProperties} height="100%" center={{ lat: 17.5, lng: 78.5 }} zoom={9} />
           
           <div className="absolute top-4 left-4 right-4 z-10 flex flex-col gap-2 pointer-events-none">
              <div className="bg-slate-900/90 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-2xl pointer-events-auto max-w-[340px]">
                 <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                       <Globe className="h-3.5 w-3.5 text-primary" />
                       <div>
                          <h4 className="text-[9px] font-black text-white uppercase tracking-[0.1em] leading-none mb-1">Spatial Identity</h4>
                          <p className="text-[7px] font-bold text-slate-400 uppercase tracking-widest opacity-60 leading-none">Vetted Perimeter Protocol active</p>
                       </div>
                    </div>
                    <Badge className="bg-emerald-500/80 text-white border-none font-bold text-[7px] uppercase tracking-widest rounded-md px-1.5 h-4">Live Link</Badge>
                 </div>
                 <Button className="w-full bg-primary hover:bg-primary/95 text-white h-9 rounded-lg text-[10px] font-bold uppercase tracking-widest shadow-xl shadow-primary/10 gap-2">
                    Analyze Market Cluster <TrendingUp className="h-3.5 w-3.5" />
                 </Button>
              </div>
           </div>

           <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 pointer-events-auto">
              <Button className="bg-white text-slate-900 border border-slate-200 h-9 px-6 rounded-lg font-bold text-[9px] uppercase tracking-widest shadow-xl hover:bg-slate-50 transition-all active:scale-95">
                Redefine Search Area
              </Button>
           </div>
        </div>

      </div>

      {/* Floating Control for Mobile (Tight) */}
      <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
         <Button 
            onClick={() => setViewMode(viewMode === "FEED" ? "MAP" : "FEED")}
            className="bg-slate-900 text-white rounded-full h-11 px-8 font-bold text-[10px] uppercase tracking-widest shadow-2xl flex items-center gap-3 border border-white/10"
         >
            {viewMode === "FEED" ? <MapIcon className="h-4 w-4 text-primary" /> : <List className="h-4 w-4 text-primary" />}
            {viewMode === "FEED" ? "Spatial Map" : "Asset Feed"}
         </Button>
      </div>
    </div>
  );
}
