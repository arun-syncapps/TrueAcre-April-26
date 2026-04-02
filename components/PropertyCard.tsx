"use client";

import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ShieldCheck, MapPin, Droplet, Heart, Trees } from "lucide-react";
import { SeedProperty, formatPrice, formatPricePerAcre } from "@/lib/seedData";
import { track, EVENTS } from "@/lib/analytics";
import Link from "next/link";
import { useState } from "react";

export default function PropertyCard({ property }: { property: SeedProperty }) {
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsSaved(!isSaved);
    track(EVENTS.PROPERTY_SAVED, { propertyId: property.id, saved: !isSaved });
  };

  const locationName = property.nearestTownName || "";

  return (
    <Link href={`/property/${property.id}`} onClick={() => track(EVENTS.PROPERTY_VIEWED, { propertyId: property.id })}>
      <Card className="group overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300 border-slate-200 hover:border-primary/30 h-full">
        <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
          <Badge variant="secondary" className="absolute top-3 left-3 z-10 font-bold bg-white/95 backdrop-blur-sm text-slate-800 shadow-sm text-xs">
            {formatPrice(property.price)}
          </Badge>
          {property.isTitleVerified && (
            <Badge className="absolute top-3 right-12 z-10 bg-green-600 hover:bg-green-700 text-white shadow-sm gap-1 text-[11px]">
              <ShieldCheck className="h-3 w-3" /> Verified
            </Badge>
          )}
          <button onClick={handleSave} className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-sm">
            <Heart className={`h-4 w-4 transition-colors ${isSaved ? "fill-red-500 text-red-500" : "text-slate-500"}`} />
          </button>
          <div className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: `url(${property.image})` }} />
        </div>

        <CardContent className="p-4 bg-white">
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold text-slate-900 leading-tight text-[15px] line-clamp-1 group-hover:text-primary transition-colors">{property.title}</h3>
            <p className="text-xs text-slate-500 flex items-center gap-1"><MapPin className="h-3 w-3" /> {locationName}</p>

            <div className="flex items-center text-xs text-slate-500 gap-2 mt-1.5">
              <span className="font-medium bg-slate-50 px-2 py-0.5 rounded">{property.acreage} Acres</span>
              <span className="flex items-center gap-0.5"><Droplet className="h-3 w-3 text-blue-500" />{property.waterSource.replace("_", " ")}</span>
              <span className="flex items-center gap-0.5"><Trees className="h-3 w-3 text-green-600" />{property.soilType.replace("_", " ")}</span>
            </div>

            <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100">
              <p className="text-[11px] text-slate-500">{formatPricePerAcre(property.pricePerAcre)}/acre • {property.titleStatus}</p>
              <span className="text-[11px] text-primary font-semibold">View Details →</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
