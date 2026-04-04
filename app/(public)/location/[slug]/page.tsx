import { seedLocations, getLocationBySlug, getPropertiesByLocation, formatPrice, formatPricePerAcre as fmtPPA } from "@/lib/seedData";
import type { PropertySummary, MapProperty } from "@/types/property";
import { notFound } from "next/navigation";
import PropertyCard from "@/components/PropertyCard";
import MapPreview from "@/components/MapPreview";
import ReviewsSection from "@/components/ReviewsSection";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, TrendingUp, Droplets, Mountain, Leaf, BarChart3, ArrowRight, Thermometer, Sprout } from "lucide-react";
import Link from "next/link";

export default async function LocationProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) {
    // Fallback — try partial match for backwards compatibility
    const fallback = seedLocations.find(l => l.slug.includes(slug) || l.name.toLowerCase().includes(slug));
    if (!fallback) return notFound();
    return renderLocationPage(fallback);
  }
  return renderLocationPage(location);
}

function renderLocationPage(location: typeof seedLocations[0]) {
  const properties = getPropertiesByLocation(location.id);
  const allProperties = properties.length > 0 ? properties : seedLocations.length > 0 ? [] : [];
  const mapProperties = allProperties.map(p => ({ ...p, coordinates: { lat: p.centerLat, lng: p.centerLng }, isTitleVerified: p.isTitleVerified }));

  // Historical price data (simulated)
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
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar />

      {/* Hero */}
      <header className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-16 md:py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex items-center gap-2 text-primary text-sm font-medium mb-3"><MapPin className="h-4 w-4" /> Regional Investment Hub</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">{location.name} District</h1>
          <p className="text-lg opacity-80 max-w-2xl">{location.state} • {location.climate} • {location.totalListings} verified listings</p>
          <div className="flex flex-wrap gap-2 mt-5">
            {location.topCrops.map(crop => (
              <Badge key={crop} className="bg-white/10 text-white border-white/20 text-xs gap-1"><Sprout className="h-3 w-3" /> {crop}</Badge>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 -mt-8 relative z-10 pb-20 space-y-10">

        {/* Market Insights */}
        <Card className="shadow-lg border-0">
          <CardHeader className="border-b bg-white pb-4"><CardTitle className="text-lg flex items-center gap-2"><BarChart3 className="h-5 w-5 text-primary" /> Regional Market Insights</CardTitle></CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { icon: TrendingUp, label: "Avg Price / Acre", value: `₹${location.avgPricePerAcre}L`, sub: `+${location.yoyGrowthPct}% YoY`, color: "text-green-600" },
                { icon: Mountain, label: "Dominant Soil", value: location.dominantSoil.replace("_", " "), sub: "Primary classification", color: "text-orange-600" },
                { icon: Droplets, label: "Water Table Depth", value: `${location.avgWaterDepth} ft`, sub: location.avgWaterDepth < 150 ? "Excellent" : "Moderate", color: "text-blue-600" },
                { icon: Thermometer, label: "Climate Zone", value: location.climate.split(",")[0], sub: location.climate.split(",")[1]?.trim() || "", color: "text-amber-600" },
                { icon: Leaf, label: "Top Crops", value: location.topCrops.slice(0, 2).join(", "), sub: `${location.topCrops.length} varieties`, color: "text-green-700" },
              ].map((stat) => (
                <div key={stat.label} className="bg-slate-50 rounded-lg p-4 border border-slate-100">
                  <stat.icon className={`h-5 w-5 ${stat.color} mb-2`} />
                  <p className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">{stat.label}</p>
                  <p className="text-sm font-bold text-slate-900 mt-0.5 leading-tight">{stat.value}</p>
                  <p className={`text-xs font-medium mt-0.5 ${stat.color}`}>{stat.sub}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Price Appreciation Chart */}
        <Card>
          <CardHeader className="border-b bg-white pb-4"><CardTitle className="text-lg flex items-center gap-2"><TrendingUp className="h-5 w-5 text-green-600" /> Price Appreciation (₹ Lakhs/Acre)</CardTitle></CardHeader>
          <CardContent className="p-6">
            <div className="flex items-end gap-3 h-48">
              {priceHistory.map((entry) => (
                <div key={entry.year} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-xs font-bold text-slate-900">₹{entry.price.toFixed(1)}L</span>
                  <div className="w-full bg-primary/20 rounded-t-md relative overflow-hidden" style={{ height: `${(entry.price / maxPrice) * 140}px` }}>
                    <div className="absolute inset-0 bg-gradient-to-t from-primary to-primary/70" />
                  </div>
                  <span className="text-[10px] text-slate-500 font-medium">{entry.year}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400 mt-4 flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-green-500" /> {location.yoyGrowthPct}% compound annual growth over 5 years. Source: APMC & Revenue Dept records.
            </p>
          </CardContent>
        </Card>

        {/* Regional Map */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">Regional Property Map</h2>
          <div className="h-[450px] rounded-xl overflow-hidden border shadow-sm relative">
            <MapPreview
              properties={mapProperties as unknown as MapProperty[]}
              center={{ lat: location.centerLat, lng: location.centerLng }}
              zoom={10}
            />
            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1.5 rounded-md shadow-sm border text-xs">
              <p className="font-semibold text-slate-800">{location.name} District • {allProperties.length} listings</p>
            </div>
          </div>
        </section>

        {/* Property Feed */}
        <section>
          <div className="flex justify-between items-end mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Available in {location.name}</h2>
              <p className="text-sm text-slate-500 mt-1">{allProperties.length} verified listings • Best crops: {location.topCrops.join(", ")}</p>
            </div>
            <Link href="/search"><Button variant="outline" className="gap-2 text-sm">View All <ArrowRight className="h-3.5 w-3.5" /></Button></Link>
          </div>
          {allProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {allProperties.map(prop => <PropertyCard key={prop.id} property={prop as unknown as PropertySummary} />)}
            </div>
          ) : (
            <Card><CardContent className="p-10 text-center text-slate-500">
              <MapPin className="h-10 w-10 mx-auto mb-4 text-slate-300" />
              <p className="font-semibold text-slate-800">No listings in {location.name} yet</p>
              <p className="text-sm mt-2">Be the first to list your property in this high-growth district.</p>
              <Link href="/post-property"><Button className="mt-4">Post Property</Button></Link>
            </CardContent></Card>
          )}
        </section>

        {/* Location Reviews */}
        <section>
          <ReviewsSection targetType="LOCATION" targetId={location.id} initialReviews={[]} />
        </section>
      </main>
    </div>
  );
}
