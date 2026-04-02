"use client";

import RBACWrapper from "@/components/auth/RBACWrapper";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, MapPin, Droplet, ShieldCheck, Trash2, ExternalLink } from "lucide-react";
import { seedProperties, formatPrice } from "@/lib/seedData";
import { track, EVENTS } from "@/lib/analytics";
import Link from "next/link";

export default function WishlistPage() {
  // Simulate saved properties (first 3 from seed data)
  const savedProperties = seedProperties.slice(0, 3);

  return (
    <RBACWrapper allowedRoles={["BUYER"]}>
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Saved Properties</h2>
          <p className="text-sm text-slate-500 mt-1">Properties you&apos;ve saved for comparison and later review.</p>
        </div>
        <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5 px-3 py-1">
          {savedProperties.length} Saved
        </Badge>
      </div>

      {savedProperties.length > 0 ? (
        <div className="space-y-4">
          {savedProperties.map((prop) => (
            <Card key={prop.id} className="overflow-hidden hover:shadow-md transition-shadow">
              <CardContent className="p-0">
                <div className="flex flex-col md:flex-row">
                  <div className="w-full md:w-48 h-36 md:h-auto bg-cover bg-center shrink-0" style={{ backgroundImage: `url(${prop.image})` }} />
                  <div className="flex-1 p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between mb-1">
                        <Link href={`/property/${prop.id}`} className="hover:text-primary transition-colors">
                          <h3 className="font-semibold text-slate-900 text-lg leading-tight">{prop.title}</h3>
                        </Link>
                        <span className="text-lg font-bold text-primary shrink-0 ml-4">{formatPrice(prop.price)}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-slate-500 mt-2">
                        <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {prop.acreage} Acres</span>
                        <span className="flex items-center gap-1"><Droplet className="h-3.5 w-3.5 text-blue-500" /> {prop.waterSource.replace("_", " ")}</span>
                        <span className="text-xs bg-slate-100 px-2 py-0.5 rounded">{prop.soilType.replace("_", " ")}</span>
                        {prop.isTitleVerified && (
                          <span className="flex items-center gap-1 text-green-600 text-xs font-medium"><ShieldCheck className="h-3.5 w-3.5" /> Verified</span>
                        )}
                      </div>
                      {prop.description && <p className="text-sm text-slate-500 mt-2 line-clamp-1">{prop.description}</p>}
                    </div>
                    <div className="flex items-center gap-2 mt-3 pt-3 border-t">
                      <Link href={`/property/${prop.id}`}>
                        <Button size="sm" className="gap-1.5 text-xs font-medium bg-primary">
                          <ExternalLink className="h-3 w-3" /> View Details
                        </Button>
                      </Link>
                      <Button size="sm" variant="ghost" className="gap-1.5 text-xs text-red-600 hover:text-red-700 hover:bg-red-50"
                        onClick={() => track(EVENTS.PROPERTY_SAVED, { propertyId: prop.id, action: "remove" })}>
                        <Trash2 className="h-3 w-3" /> Remove
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-10 text-center text-slate-500">
            <Heart className="h-10 w-10 mx-auto mb-4 text-slate-300" />
            <h3 className="text-lg font-semibold text-slate-800">No Saved Properties</h3>
            <p className="max-w-xs mx-auto mt-2 text-sm">Explore the map to find your ideal farmland and save it to compare side-by-side.</p>
            <Link href="/search"><Button className="mt-6">Browse Map</Button></Link>
          </CardContent>
        </Card>
      )}
    </RBACWrapper>
  );
}
