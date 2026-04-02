import Navbar from "@/components/Navbar";
import FilterBar from "@/components/FilterBar";
import PropertyCard from "@/components/PropertyCard";
import MapPreview from "@/components/MapPreview";
import { seedProperties, getVerifiedProperties, formatPrice } from "@/lib/seedData";
import { ShieldCheck, Star, TrendingUp, Bell, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SearchPage() {
  const verifiedCount = getVerifiedProperties().length;
  const mapProperties = seedProperties.map(p => ({
    ...p,
    coordinates: { lat: p.centerLat, lng: p.centerLng },
    isTitleVerified: p.isTitleVerified,
  }));

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col">
      <Navbar />
      <FilterBar />

      <main className="flex-1 flex flex-col md:flex-row h-[calc(100vh-120px)] overflow-hidden">
        <div className="w-full md:w-1/2 flex flex-col overflow-y-auto bg-slate-50 pb-10">
          <div className="p-4 md:p-6">
            <div className="flex items-center gap-4 mb-5 bg-white border rounded-lg px-4 py-3">
              <div className="flex items-center gap-2 text-xs text-slate-600"><ShieldCheck className="h-4 w-4 text-green-600" /><span><strong className="text-slate-900">{verifiedCount}</strong> Verified</span></div>
              <div className="h-4 w-px bg-slate-200" />
              <div className="flex items-center gap-2 text-xs text-slate-600"><Star className="h-4 w-4 text-amber-500" /><span><strong className="text-slate-900">4.8</strong> Avg Rating</span></div>
              <div className="h-4 w-px bg-slate-200" />
              <div className="flex items-center gap-2 text-xs text-slate-600"><TrendingUp className="h-4 w-4 text-primary" /><span><strong className="text-slate-900">+18%</strong> YoY</span></div>
            </div>

            <h1 className="text-xl md:text-2xl font-bold text-slate-900 mb-1">Verified Farmlands Across India</h1>
            <p className="text-slate-500 mb-6 text-sm">{seedProperties.length} premium agricultural plots across Telangana, AP, and Maharashtra.</p>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
              {seedProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>

            <div className="mt-8 text-center p-6 bg-white border rounded-lg">
              <Bell className="h-8 w-8 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-800 font-semibold mb-1">Can't find what you're looking for?</p>
              <p className="text-sm text-slate-500 mb-4">Set up a location alert and we'll notify you when new listings match.</p>
              <Button className="px-6 font-semibold">Create Location Alert</Button>
            </div>
          </div>
        </div>

        <div className="hidden md:flex flex-col md:w-1/2 bg-slate-200 border-l relative shrink-0 min-h-[calc(100vh-120px)]">
          <div className="flex-1 w-full h-full relative">
            <MapPreview properties={mapProperties as any} />
          </div>
        </div>
      </main>
    </div>
  );
}
