"use client";

import { 
  MapPin, ShieldCheck, Droplet, Trees, 
  Heart, TrendingUp, MessageCircle, ExternalLink, 
  CheckCircle, Map
} from "lucide-react";
import { Button } from "./ui/button";
import Link from "next/link";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";

interface PropertyCardProps {
  property: {
    id: string;
    title: string;
    slug?: string;
    price: number;
    acreage: number;
    location: { name: string; slug?: string };
    waterSource?: string;
    soilType?: string;
    media?: { url: string }[];
    image?: string;
    verificationStatus?: string;
    owner?: {
      name: string;
      image?: string;
      id: string;
    };
    description?: string;
    isWishlisted?: boolean;
  };
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const isVerified = property.verificationStatus === "APPROVED";

  return (
    <Card className="group relative overflow-hidden bg-white border-slate-200/60 shadow-sm hover:shadow-xl transition-all duration-500 rounded-2xl cursor-pointer active:scale-[0.98] border-[0.5px]">
      
      {/* Search Result Image Node (Airbnb Compact Ratio) */}
      <div className="relative aspect-[4/3] overflow-hidden leading-none bg-slate-100">
        <Link href={`/property/${property.id}`}>
          <img 
            src={property.media?.[0]?.url || property.image || "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=600"} 
            alt={property.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
          />
          <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
        </Link>
        
        <div className="absolute top-3 left-3 flex gap-1.5">
           {isVerified && (
             <Badge className="bg-emerald-500 text-white border-none px-2 py-0.5 font-bold text-[9px] uppercase tracking-wider rounded-md flex items-center gap-1 shadow-sm">
                <ShieldCheck className="h-3 w-3" /> Vetted
             </Badge>
           )}
        </div>

        <button className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-slate-900 hover:bg-white hover:text-red-500 transition-all shadow-sm">
           <Heart className={`h-3.5 w-3.5 ${property.isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
        </button>
      </div>

      <CardContent className="p-3.5 space-y-2.5">
        <div className="flex justify-between items-start gap-2">
           <div className="space-y-0.5 flex-1 min-w-0">
              <Link href={`/property/${property.id}`}>
                <h3 className="text-[13px] font-bold text-slate-900 tracking-tight leading-tight hover:text-primary transition-colors truncate">
                   {property.title}
                </h3>
              </Link>
              <div className="flex items-center gap-1 text-[9px] font-bold text-slate-400 uppercase tracking-widest opacity-70 leading-none">
                <MapPin className="h-2.5 w-2.5" /> {property.location?.name || "Market District"}
              </div>
           </div>
           <div className="text-right shrink-0">
              <p className="text-sm font-black text-slate-900 tracking-tighter leading-none italic">
                 ₹{(property.price / 10000000).toFixed(1)} Cr
              </p>
           </div>
        </div>

        {/* Compact Analytical Strip */}
        <div className="flex items-center gap-3 py-2 border-y border-slate-50">
           {[
             { val: `${property.acreage} ac`, icon: TrendingUp },
             { val: property.soilType || "Red", icon: Droplet },
             { val: property.waterSource || "Bore", icon: Map },
           ].map((spec, i) => (
             <div key={i} className="flex items-center gap-1.5">
                <spec.icon className="h-2.5 w-2.5 text-primary opacity-40" />
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">{spec.val}</span>
             </div>
           ))}
        </div>

        {/* LinkedIn Identity Footer (Compact) */}
        <div className="flex items-center justify-between pt-1">
           <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-md bg-slate-100 border border-slate-200 overflow-hidden">
                 <img src={property.owner?.image || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=32"} className="h-full w-full object-cover" alt="" />
              </div>
              <p className="text-[9px] font-bold text-slate-900 tracking-tight leading-none uppercase">{property.owner?.name?.split(' ')[0] || "Agent"}</p>
           </div>
           <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="h-7 w-7 rounded-md hover:bg-slate-50 text-slate-400">
                 <MessageCircle className="h-3.5 w-3.5" />
              </Button>
              <Link href={`/property/${property.id}`}>
                 <Button className="h-7 px-3 bg-slate-900 text-white hover:bg-primary transition-all text-[9px] font-bold uppercase tracking-widest rounded-md border-none flex gap-1.5">
                    Intel <ExternalLink className="h-2.5 w-2.5 opacity-50" />
                 </Button>
              </Link>
           </div>
        </div>
      </CardContent>
    </Card>
  );
}
