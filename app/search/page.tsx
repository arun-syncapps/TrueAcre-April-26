"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import FilterBar from "@/components/FilterBar";
import PropertyCard from "@/components/PropertyCard";
import MapPreview from "@/components/MapPreview";
import { ShieldCheck, Star, TrendingUp, Bell, Loader2, AlertCircle, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { track, EVENTS } from "@/lib/analytics";
import type { PropertySummary, MapProperty } from "@/types/property";

export default function SearchPage() {
  const [properties, setProperties] = useState<PropertySummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProperties() {
      try {
        setLoading(true);
        const res = await fetch("/api/properties");
        if (!res.ok) throw new Error("Failed to fetch listings");
        const data = await res.json();
        // API now returns { properties, pagination }; fall back gracefully for backwards compat.
        const list: PropertySummary[] = Array.isArray(data) ? data : (data.properties ?? []);
        setProperties(list);
        track("search_completed" as Parameters<typeof track>[0], { count: list.length });
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    }
    fetchProperties();
  }, []);

  const verifiedCount = properties.filter(p => p.verificationStatus === "APPROVED").length;

  const mapProperties: MapProperty[] = properties.map(p => ({
    ...p,
    coordinates: { lat: p.centerLat, lng: p.centerLng },
    isTitleVerified: p.verificationStatus === "APPROVED",
  }));

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col">
      <Navbar />
      <FilterBar />

      <main className="flex-1 flex flex-col md:flex-row h-[calc(100vh-120px)] overflow-hidden">
        {/* List View */}
        <div className="w-full md:w-1/2 flex flex-col overflow-y-auto bg-slate-50 pb-10">
          <div className="p-4 md:p-8">
            {/* Trust Badges Tier */}
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500 bg-white border-2 border-slate-50 px-4 py-2 rounded-xl shadow-sm">
                 <ShieldCheck className="h-4 w-4 text-emerald-600" />
                 <span><strong className="text-slate-900">{verifiedCount}</strong> Legal Checks Approved</span>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500 bg-white border-2 border-slate-50 px-4 py-2 rounded-xl shadow-sm">
                 <Star className="h-4 w-4 text-amber-500" />
                 <span><strong className="text-slate-900">4.9</strong> High-Trust Rating</span>
              </div>
            </div>

            <div className="mb-10">
               <h1 className="text-3xl font-black text-slate-900 tracking-tighter mb-2 uppercase">Verified Land Assets</h1>
               <p className="text-slate-500 font-medium font-medium">Discover unique agricultural terrain with 100% legal audit trails.</p>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 opacity-40">
                <Loader2 className="h-10 w-10 animate-spin text-primary mb-4" />
                <p className="text-xs font-black uppercase tracking-widest">Querying GIS Database...</p>
              </div>
            ) : error ? (
              <div className="p-8 bg-red-50 border-2 border-red-100 rounded-[2rem] text-center">
                 <AlertCircle className="h-10 w-10 text-red-500 mx-auto mb-4" />
                 <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight">Search Disrupted</h2>
                 <p className="text-xs text-red-700 font-medium mt-1 leading-relaxed">Ensure your DATABASE_URL is correctly configured in the .env file to enable live listings.</p>
                 <Button variant="outline" className="mt-6 border-red-200 text-red-700 font-black h-12 rounded-xl uppercase text-[10px] tracking-widest" onClick={() => window.location.reload()}>Retry Query</Button>
              </div>
            ) : properties.length === 0 ? (
               <div className="text-center py-20 bg-white border-2 border-dashed border-slate-200 rounded-[3rem]">
                  <MapPin className="h-12 w-12 text-slate-200 mx-auto mb-4" />
                  <h3 className="text-xl font-black text-slate-900 uppercase">No active listings</h3>
                  <p className="text-sm text-slate-500 font-medium mt-2">Check back soon for new legal audits in your area.</p>
               </div>
            ) : (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {properties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            )}

            <div className="mt-12 bg-slate-900 text-white p-10 rounded-[2.5rem] relative overflow-hidden group shadow-2xl">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                <Bell className="h-32 w-32" />
              </div>
              <div className="relative z-10">
                <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-2">Automated Discovery</p>
                <h3 className="text-2xl font-black text-white leading-tight mb-4 uppercase tracking-tighter">Receive Priority Asset Alerts</h3>
                <p className="text-sm text-slate-400 font-medium mb-8 max-w-sm">We&apos;ll notify you via WhatsApp the moment a new property in your target mandal passes the 15-year EC audit.</p>
                <Button className="h-14 px-8 font-black bg-primary text-white rounded-2xl shadow-xl shadow-primary/30 uppercase tracking-widest text-[10px]">Setup Location Alert</Button>
              </div>
            </div>
          </div>
        </div>

        {/* Map View */}
        <div className="hidden md:flex flex-col md:w-1/2 bg-slate-200 border-l relative shrink-0 min-h-[calc(100vh-120px)]">
           <MapPreview properties={mapProperties} />
        </div>
      </main>
    </div>
  );
}
