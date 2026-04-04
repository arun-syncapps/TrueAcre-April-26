import { seedProperties } from "@/lib/seedData";
import type { MapProperty } from "@/types/property";
import MapPreview from "@/components/MapPreview";
import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Filter, Layers, ListFilter } from "lucide-react";

export default function FullMapViewPage() {
  const mapProperties = seedProperties.map(p => ({
    ...p,
    coordinates: { lat: p.centerLat, lng: p.centerLng },
  }));

  // Average coords for Telangana/AP region center
  const center = { lat: 17.5, lng: 78.5 };

  return (
    <div className="h-screen w-screen flex flex-col bg-slate-50 overflow-hidden">
      <div className="z-20 shadow-sm relative"><Navbar /></div>
      
      <div className="flex-1 relative flex">
        {/* Floating Controls Overlay */}
        <div className="absolute top-4 left-4 z-10 w-80 flex flex-col gap-3">
          <Card className="bg-white/95 backdrop-blur shadow-lg border-primary/20 p-4">
            <h1 className="font-bold text-lg text-slate-900 mb-1">Farmland Explorer</h1>
            <p className="text-sm text-slate-500 mb-4">{mapProperties.length} active plots in your viewport</p>
            
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1"><Filter className="h-3 w-3"/> Filters</label>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="cursor-pointer hover:bg-primary/20">All Types</Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-slate-100">Red Soil</Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-slate-100">Black Cotton</Badge>
                </div>
              </div>
              
              <div>
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1"><Layers className="h-3 w-3" /> Map Layers</label>
                <div className="grid grid-cols-2 gap-2">
                  <div className="border rounded-md p-2 text-center text-xs font-medium cursor-pointer border-primary bg-primary/5 text-primary">Price Heatmap</div>
                  <div className="border rounded-md p-2 text-center text-xs font-medium cursor-pointer hover:bg-slate-50">Soil Types</div>
                  <div className="border rounded-md p-2 text-center text-xs font-medium cursor-pointer hover:bg-slate-50">Water Zones</div>
                  <div className="border rounded-md p-2 text-center text-xs font-medium cursor-pointer hover:bg-slate-50">Zoning</div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* View Toggle */}
        <div className="absolute top-4 right-4 z-10">
          <div className="bg-white shadow-md rounded-lg flex p-1 border">
            <div className="px-4 py-1.5 text-sm font-medium bg-slate-100 rounded-md cursor-pointer text-slate-900">Map</div>
            <div className="px-4 py-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 cursor-pointer flex items-center gap-1"><ListFilter className="h-4 w-4"/> List</div>
          </div>
        </div>

        {/* The Map */}
        <div className="flex-1 w-full h-full">
          <MapPreview 
            properties={mapProperties as unknown as MapProperty[]} 
            center={center} 
            zoom={9} 
          />
        </div>
      </div>
    </div>
  );
}
