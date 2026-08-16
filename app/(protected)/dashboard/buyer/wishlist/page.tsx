"use client";

import RBACWrapper from "@/components/auth/RBACWrapper";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, MapPin, Droplet, ShieldCheck, Trash2, ExternalLink } from "lucide-react";
import { seedProperties, formatPrice } from "@/lib/seedData";
import { track, EVENTS } from "@/lib/analytics";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function WishlistPage() {
  // Simulate saved properties (first 3 from seed data)
  const savedProperties = seedProperties.slice(0, 3);

  return (
    <RBACWrapper allowedRoles={["BUYER"]}>
      <div className="min-h-screen bg-slate-50 font-sans pb-20">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
            <div>
              <h1 className="text-4xl font-black tracking-tighter text-slate-900 uppercase italic">Saved Properties</h1>
              <p className="text-slate-500 font-medium text-lg">Properties you&apos;ve saved for comparison and later review.</p>
            </div>
            <Badge className="bg-primary/10 text-primary border-primary/20 px-6 py-2 rounded-xl font-black text-xs uppercase tracking-widest shadow-sm">
              {savedProperties.length} Saved
            </Badge>
          </div>

          {savedProperties.length > 0 ? (
            <div className="space-y-6">
              {savedProperties.map((prop) => (
                <Card key={prop.id} className="overflow-hidden border-slate-100 shadow-sm rounded-3xl hover:shadow-md transition-all group">
                  <CardContent className="p-0">
                    <div className="flex flex-col md:flex-row">
                      <div className="w-full md:w-72 h-48 md:h-auto overflow-hidden shrink-0">
                        <img 
                          src={prop.image} 
                          alt="" 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                        />
                      </div>
                      <div className="flex-1 p-8 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between mb-2">
                            <Link href={`/property/${prop.id}`} className="hover:text-primary transition-colors">
                              <h3 className="font-extrabold text-2xl text-slate-900 tracking-tight leading-tight">{prop.title}</h3>
                            </Link>
                            <span className="text-2xl font-black text-primary tracking-tighter shrink-0 ml-6 uppercase">{formatPrice(prop.price)}</span>
                          </div>
                          <div className="flex flex-wrap items-center gap-4 border-b border-slate-50 pb-4 mb-4">
                            <span className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-400">
                              <MapPin className="h-4 w-4 text-primary" /> {prop.acreage} Acres
                            </span>
                            <span className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-400">
                              <Droplet className="h-4 w-4 text-blue-500" /> {prop.waterSource.replace("_", " ")}
                            </span>
                            <Badge className="bg-slate-50 text-slate-400 border-none font-black text-[10px] uppercase tracking-widest px-3 py-1">{prop.soilType.replace("_", " ")}</Badge>
                            {prop.isTitleVerified && (
                              <Badge className="bg-emerald-50 text-emerald-600 border-none font-black text-[10px] uppercase tracking-widest px-3 py-1 flex items-center gap-1.5">
                                <ShieldCheck className="h-3.5 w-3.5" /> Verified
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-slate-500 font-medium leading-relaxed line-clamp-2 max-w-3xl">
                            {prop.description || "Premium agricultural asset with verified title and high-yield soil profile. Secure your legacy investment today."}
                          </p>
                        </div>
                        <div className="flex items-center gap-4 mt-8">
                          <Link href={`/property/${prop.id}`}>
                            <Button className="h-12 px-8 bg-primary text-white font-black uppercase text-[10px] tracking-widest rounded-xl hover:bg-primary/90 transition-all gap-2 shadow-lg shadow-primary/20">
                              <ExternalLink className="h-4 w-4" /> View Details
                            </Button>
                          </Link>
                          <Button variant="ghost" 
                            className="h-12 px-6 text-red-600 hover:text-red-700 hover:bg-red-50 font-black uppercase text-[10px] tracking-widest rounded-xl gap-2 transition-all"
                            onClick={() => track(EVENTS.PROPERTY_SAVED, { propertyId: prop.id, action: "remove" })}>
                            <Trash2 className="h-4 w-4" /> Remove
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="rounded-[3.5rem] border-2 border-dashed border-slate-200 bg-white">
              <CardContent className="p-20 text-center text-slate-500">
                <div className="h-24 w-24 rounded-[2rem] bg-slate-50 flex items-center justify-center mx-auto mb-8 shadow-inner">
                   <Heart className="h-10 w-10 text-slate-300" />
                </div>
                <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">No Saved Assets Portfolio</h3>
                <p className="max-w-md mx-auto mt-4 text-slate-500 font-medium leading-relaxed">Explore India&apos;s most trusted farmland map to find your ideal sovereign land investment and save it here.</p>
                <Link href="/search"><Button className="mt-10 h-16 px-12 bg-primary text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-2xl shadow-primary/20">Launch Global Map Search</Button></Link>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </RBACWrapper>
  );
}
