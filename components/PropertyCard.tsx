"use client";

import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ShieldCheck, MapPin, Droplet, Heart, Trees, TrendingUp, Info } from "lucide-react";
import { track, EVENTS } from "@/lib/analytics";
import Link from "next/link";
import { useState } from "react";

export default function PropertyCard({ property }: { property: any }) {
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsSaved(!isSaved);
    track(EVENTS.PROPERTY_SAVED, { propertyId: property.id, saved: !isSaved });
  };

  const locationName = property.location?.name || property.nearestTownName || "Vikarabad";
  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(property.price);

  const pricePerAcre = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(property.pricePerAcre || (property.price / property.acreage));

  const isVerified = property.verificationStatus === "APPROVED";

  return (
    <Link href={`/property/${property.slug || property.id}`} onClick={() => track(EVENTS.PROPERTY_VIEWED, { propertyId: property.id })}>
      <Card className="group overflow-hidden cursor-pointer hover:shadow-2xl transition-all duration-500 border-2 border-slate-100 hover:border-primary/20 rounded-[2rem] bg-white h-full relative">
        <div className="relative h-56 w-full bg-slate-100 overflow-hidden">
          <Badge variant="secondary" className="absolute top-4 left-4 z-10 font-black bg-slate-900 border-none text-white shadow-xl text-xs py-2 px-4 rounded-xl">
            {formattedPrice}
          </Badge>
          
          {isVerified && (
            <Badge className="absolute top-4 right-14 z-10 bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl gap-1.5 font-black uppercase text-[9px] tracking-widest py-2 px-3 rounded-xl border-none">
              <ShieldCheck className="h-3 w-3" /> 100% Legal
            </Badge>
          )}

          <button onClick={handleSave} className="absolute top-4 right-4 z-10 w-10 h-10 rounded-xl bg-white/90 backdrop-blur-md flex items-center justify-center hover:bg-white transition-all shadow-lg group-hover:scale-110 active:scale-95">
            <Heart className={`h-5 w-5 transition-colors ${isSaved ? "fill-red-500 text-red-500" : "text-slate-400"}`} />
          </button>
          
          <img 
            src={`https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop`} 
            alt={property.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        <CardContent className="p-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-1.5">
                <TrendingUp className="h-3 w-3" /> High ROI Asset
              </p>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{property.zoning || "AGRICULTURAL"}</p>
            </div>

            <h3 className="font-black text-slate-900 leading-tight text-lg line-clamp-1 group-hover:text-primary transition-colors tracking-tight uppercase">{property.title}</h3>
            
            <div className="flex items-center gap-3 mt-1">
               <p className="text-xs text-slate-500 font-bold flex items-center gap-1.5 uppercase tracking-tight">
                  <MapPin className="h-3.5 w-3.5 text-primary" /> {locationName}
               </p>
               <div className="h-1 w-1 bg-slate-300 rounded-full" />
               <p className="text-xs text-slate-500 font-bold uppercase tracking-tight">{property.acreage} Acres</p>
            </div>

            <div className="flex flex-wrap items-center text-[10px] font-black text-slate-400 gap-4 mt-4 uppercase tracking-widest">
              <span className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                <Droplet className="h-3 w-3 text-blue-500" /> {property.waterSource?.replace("_", " ") || "BOREWELL"}
              </span>
              <span className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                <Trees className="h-3 w-3 text-emerald-600" /> {property.soilType?.replace("_", " ") || "RED"}
              </span>
            </div>

            <div className="flex items-center justify-between mt-6 pt-5 border-t border-slate-100">
              <div className="flex flex-col">
                <p className="text-[12px] font-black text-slate-900 uppercase tracking-tighter">{pricePerAcre} / acre</p>
                <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-0.5">{property.titleStatus || "CLEAR"} Title</p>
              </div>
              <div className="h-10 w-10 bg-slate-50 rounded-xl flex items-center justify-center group-hover:bg-primary transition-colors">
                <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-white transition-colors" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

function ArrowRight(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
  );
}
