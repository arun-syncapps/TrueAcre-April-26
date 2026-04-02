import { seedProperties, getPropertyById, formatPrice, formatPricePerAcre } from "@/lib/seedData";
import { notFound } from "next/navigation";
import { MapPin, ShieldCheck, Droplet, Trees, Tractor, Calculator, AlertCircle, Phone, Share2, Heart, ArrowLeft, Ruler, Mountain, Navigation, Calendar, User, CheckCircle, Route, Zap, Image as ImageIcon, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import MapPreview from "@/components/MapPreview";
import PropertyCard from "@/components/PropertyCard";
import ReviewsSection from "@/components/ReviewsSection";
import Navbar from "@/components/Navbar";
import Link from "next/link";

function ROICalculator({ property }: { property: typeof seedProperties[0] }) {
  const cropOptions = [
    { name: "Paddy (Sona Masuri)", yieldPerAcre: 2.5, ratePerTon: 22000, soil: "all" },
    { name: "Mango (Teja)", yieldPerAcre: 4, ratePerTon: 45000, soil: "RED" },
    { name: "Cotton (Bt)", yieldPerAcre: 1.8, ratePerTon: 65000, soil: "BLACK_COTTON" },
    { name: "Grapes (Thompson)", yieldPerAcre: 8, ratePerTon: 35000, soil: "RED" },
    { name: "Coconut", yieldPerAcre: 3.5, ratePerTon: 18000, soil: "LATERITE" },
  ];
  const bestCrop = cropOptions.find(c => c.soil === property.soilType) || cropOptions[0];
  const revenue = bestCrop.yieldPerAcre * bestCrop.ratePerTon * property.acreage;
  const expenses = revenue * 0.35;
  const netProfit = revenue - expenses;

  return (
    <Card className="sticky top-20 border-primary/20 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50/50 border-b pb-4">
        <CardTitle className="text-lg flex items-center gap-2"><Calculator className="h-5 w-5 text-primary" /> Investor ROI Calculator</CardTitle>
      </CardHeader>
      <CardContent className="pt-5">
        <div className="space-y-3 text-sm">
          <div className="flex justify-between"><span className="text-slate-500">Land Area</span><span className="font-bold">{property.acreage} Acres</span></div>
          <div className="flex justify-between"><span className="text-slate-500">Listing Price</span><span className="font-bold">{formatPrice(property.price)}</span></div>
          <div className="flex justify-between"><span className="text-slate-500">Price/Acre</span><span className="font-bold">{formatPricePerAcre(property.pricePerAcre)}</span></div>
          <div className="flex justify-between border-b pb-3"><span className="text-slate-500">Best Crop</span><span className="font-bold text-green-700">{bestCrop.name}</span></div>
          <div className="bg-green-50 border border-green-100 rounded-lg p-4">
            <p className="text-xs text-green-700 font-medium mb-1">Projected Annual Revenue</p>
            <p className="text-2xl font-bold text-green-800">₹{(revenue / 100000).toFixed(1)}L</p>
            <div className="flex justify-between text-xs text-green-600 mt-2 pt-2 border-t border-green-200">
              <span>Expenses: ₹{(expenses / 100000).toFixed(1)}L</span>
              <span className="font-bold">Net: ₹{(netProfit / 100000).toFixed(1)}L</span>
            </div>
          </div>
          <p className="text-[11px] text-slate-400 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> Based on regional APMC rates.</p>
          <div className="space-y-2 pt-2">
            <Button className="w-full bg-primary font-semibold" size="lg">Contact Agent</Button>
            <Button className="w-full font-medium" variant="outline"><Phone className="h-4 w-4 mr-2" /> Request Site Visit</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  const property = getPropertyById(params.id) || seedProperties[0];
  if (!property) notFound();

  const similar = seedProperties.filter(p => p.id !== property.id && p.soilType === property.soilType).slice(0, 3);
  const daysAgo = Math.floor((Date.now() - new Date(property.listedAt).getTime()) / 86400000);
  const coords = { lat: property.centerLat, lng: property.centerLng };
  const mapProperty = { ...property, coordinates: coords, isTitleVerified: property.isTitleVerified };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar />
      <div className="w-full h-[50vh] md:h-[60vh] relative bg-slate-900 group">
        <img src={property.image} alt={property.title} className="w-full h-full object-cover opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/10 to-transparent" />
        
        {/* Multi-image indicator */}
        <div className="absolute bottom-6 right-8 flex gap-2">
            <Button size="sm" variant="ghost" className="bg-black/50 text-white hover:bg-black/70 backdrop-blur-md border-white/20 gap-2">
                <ImageIcon className="h-4 w-4" /> View All 12 Photos
            </Button>
            <Button size="sm" variant="ghost" className="bg-black/50 text-white hover:bg-black/70 backdrop-blur-md border-white/20 gap-2">
                <Video className="h-4 w-4" /> Virtual Tour
            </Button>
        </div>

        <div className="absolute top-4 left-4 md:left-8 right-4 md:right-8 flex justify-between z-10">
          <Link href="/search"><Button variant="ghost" className="bg-white/90 backdrop-blur-sm hover:bg-white gap-2 font-medium shadow-sm"><ArrowLeft className="h-4 w-4" /> Back</Button></Link>
          <div className="flex gap-2">
            <Button variant="ghost" className="bg-white/90 backdrop-blur-sm hover:bg-white shadow-sm" size="icon"><Heart className="h-4 w-4" /></Button>
            <Button variant="ghost" className="bg-white/90 backdrop-blur-sm hover:bg-white shadow-sm" size="icon"><Share2 className="h-4 w-4" /></Button>
          </div>
        </div>
        <div className="absolute bottom-6 left-4 md:left-8 text-white max-w-3xl">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <Badge className="bg-primary text-sm py-1 px-3 tracking-tight font-bold">{property.listingStatus}</Badge>
            <Badge className="bg-white/20 backdrop-blur-sm text-sm py-1 px-3 border-white/30">{property.zoning.replace("_", " ")}</Badge>
            {property.isTitleVerified && (
                <Badge className="bg-green-600 text-sm py-1 px-3 gap-1 shadow-lg shadow-green-600/20">
                    <ShieldCheck className="h-4 w-4" /> TrueAcre Verified
                </Badge>
            )}
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tighter mb-2">{property.title}</h1>
          <p className="text-base md:text-lg text-slate-200 flex items-center gap-2 opacity-90"><MapPin className="h-5 w-5 text-primary" /> {property.nearestTownName} • {property.acreage} Premium Acres</p>
        </div>
      </div>

      <div className="bg-white border-b sticky top-0 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-4xl font-black text-slate-900 tracking-tight">{formatPrice(property.price)}</p>
            <p className="text-sm text-slate-500 font-bold flex items-center gap-1">
                {formatPricePerAcre(property.pricePerAcre)} / acre 
                <span className="h-1 w-1 bg-slate-300 rounded-full mx-1"></span>
                <span className="text-green-600">Invest Grade</span>
            </p>
          </div>
          <div className="flex gap-3 flex-wrap">
            <Badge variant="outline" className="text-slate-600 px-4 py-2 gap-2 bg-slate-50 border-slate-200"><User className="h-3 w-3" /> Managed by {property.ownerId === "user-ravi" ? "Ravi Kumar" : "Anitha Reddy"}</Badge>
            <Badge variant="outline" className="text-slate-600 px-4 py-2 gap-2 bg-slate-50 border-slate-200"><Calendar className="h-3 w-3" /> {daysAgo}d on Market</Badge>
            <Badge variant="outline" className="text-slate-600 px-4 py-2 bg-slate-50 border-slate-200">{property.viewCount} Impressions</Badge>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            
            {/* Trust Shield / Verification Status */}
            <section className="bg-slate-900 text-white rounded-3xl p-8 overflow-hidden relative">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                    <ShieldCheck className="h-48 w-48" />
                </div>
                <div className="relative z-10">
                    <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary mb-2">Legal Verification Report</h3>
                    <h2 className="text-2xl font-bold mb-6">Document Authenticity Score</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <div className="text-6xl font-black text-primary mb-2">85<span className="text-2xl text-slate-500">/100</span></div>
                            <p className="text-slate-400 text-sm leading-relaxed">Based on 12-point title check, physical survey, and government record verification by TrueAcre Legal Team.</p>
                        </div>
                        <div className="space-y-3">
                            {[
                                { name: "Pattadar Passbook", status: "VERIFIED" },
                                { name: "Encumbrance Certificate", status: "VERIFIED" },
                                { name: "7/12 Extract / RTC", status: "VERIFIED" },
                                { name: "Survey Map Boundary", status: "PENDING" },
                            ].map(doc => (
                                <div key={doc.name} className="flex items-center justify-between text-xs font-bold border-b border-white/10 pb-2">
                                    <span className="text-slate-300">{doc.name}</span>
                                    <span className={doc.status === 'VERIFIED' ? "text-green-500" : "text-amber-500"}>{doc.status}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Investment Thesis</h2>
                <div className="bg-white rounded-2xl border-2 border-slate-100 p-8 shadow-sm">
                    <p className="text-slate-600 text-lg leading-relaxed">{property.description}</p>
                </div>
            </section>

            <section className="space-y-6">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Technical Data</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: Ruler, value: `${property.acreage} Acres`, label: "Farm Area", detail: "Fully Surveyed" },
                  { icon: Droplet, value: property.waterSource.replace("_", " "), label: "Water Asset", detail: "Perennial Flow" },
                  { icon: Trees, value: property.soilType.replace("_", " "), label: "Soil Class", detail: "High Nutrient" },
                  { icon: Tractor, value: property.zoning.replace("_", " "), label: "Land Zone", detail: "Mixed Potential" },
                  { icon: Mountain, value: `${property.elevation} ft`, label: "Altitude", detail: "Optimal Drainage" },
                  { icon: Route, value: `${property.roadFrontageM || "N/A"}m`, label: "Access Line", detail: "Public Road" },
                  { icon: Navigation, value: property.nearestTownName, label: "Logistics Hub", detail: "Active Market" },
                  { icon: Zap, value: `${property.distHighwayKm} km`, label: "Main Connector", detail: "Fast Transit" },
                ].map((a) => (
                  <Card key={a.label} className="border-none shadow-md bg-slate-50 hover:bg-white transition-colors group">
                    <CardContent className="p-5 flex flex-col items-center text-center">
                        <div className="bg-white p-3 rounded-2xl shadow-sm mb-4 group-hover:scale-110 transition-transform">
                            <a.icon className="h-6 w-6 text-primary" />
                        </div>
                        <p className="text-base font-black text-slate-900">{a.value}</p>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-tighter mt-1">{a.label}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section className="bg-white rounded-3xl border-2 border-slate-100 p-8 shadow-sm">
              <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
                <CheckCircle className="h-7 w-7 text-green-500" /> Key Assets
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {property.features.map((f) => (
                    <div key={f} className="flex items-center gap-4 text-sm font-bold text-slate-700 bg-slate-50 p-4 rounded-2xl border border-transparent hover:border-green-100 hover:bg-green-50/30 transition-all">
                        <div className="h-2 w-2 bg-green-500 rounded-full" />
                        {f}
                    </div>
                ))}
              </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">GIS Boundary Analysis</h2>
                <div className="w-full h-[500px] border-4 border-white rounded-[2rem] overflow-hidden shadow-2xl relative">
                    <MapPreview properties={[mapProperty] as any} center={coords} zoom={13} singleProperty={true} />
                </div>
            </section>

            <section className="pt-4">
              <ReviewsSection targetType="PROPERTY" targetId={property.id} />
            </section>

            {similar.length > 0 && (
              <section><h2 className="text-lg font-bold text-slate-900 mb-4">Similar Properties</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">{similar.map(p => <PropertyCard key={p.id} property={p} />)}</div>
              </section>
            )}
          </div>
          <div className="lg:col-span-1"><ROICalculator property={property} /></div>
        </div>
      </div>
    </div>
  );
}
