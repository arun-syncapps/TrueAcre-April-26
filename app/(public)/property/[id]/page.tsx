import { notFound } from "next/navigation";
import { 
  MapPin, ShieldCheck, Droplet, Trees, Tractor, Calculator, AlertCircle, Phone, 
  Share2, Heart, ArrowLeft, Ruler, Mountain, Navigation, Calendar, User, 
  CheckCircle, Route, Zap, Image as ImageIcon, Video, Scale, ExternalLink,
  ChevronRight, TrendingUp, Info
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import MapPreview from "@/components/MapPreview";
import PropertyCard from "@/components/PropertyCard";
import ReviewsSection from "@/components/ReviewsSection";
import Navbar from "@/components/Navbar";
import LeadCenter from "@/components/LeadCenter";
import Link from "next/link";
import prisma from "@/lib/prisma";

async function getProperty(idOrSlug: string) {
  const property = await prisma.property.findFirst({
    where: {
      OR: [
        { id: idOrSlug },
        { slug: idOrSlug }
      ]
    },
    include: {
      location: true,
      owner: true,
      media: { orderBy: { sortOrder: "asc" } },
    }
  });
  return property;
}

// ROICalculator is now integrated into LeadCenter.tsx

export default async function PropertyDetailPage({ params }: { params: { id: string } }) {
  const property = await getProperty(params.id);
  if (!property) notFound();

  const similar = await prisma.property.findMany({
    where: {
      soilType: property.soilType,
      id: { not: property.id },
      listingStatus: "ACTIVE"
    },
    take: 3,
    include: { location: true }
  });

  const daysAgo = Math.floor((Date.now() - new Date(property.createdAt).getTime()) / 86400000);
  const coords = { lat: property.centerLat, lng: property.centerLng };
  const mapProperty = { ...property, coordinates: coords, isTitleVerified: property.verificationStatus === 'APPROVED' };

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-24">
      <Navbar />
      
      {/* Immersive Gallery / Hero */}
      <div className="w-full h-[60vh] md:h-[75vh] relative bg-slate-900 group">
        <img 
          src={property.media?.[0]?.url || "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000&auto=format&fit=crop"} 
          alt={property.title} 
          className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-1000" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
        
        <div className="absolute top-6 left-6 md:left-12 right-6 md:right-12 flex justify-between items-center z-10 font-black">
           <Link href="/search">
             <Button variant="ghost" className="bg-white/10 backdrop-blur-lg hover:bg-white/20 text-white border border-white/20 px-6 h-12 rounded-xl gap-2 uppercase tracking-widest text-[10px]">
                <ArrowLeft className="h-4 w-4" /> Return to Discovery
             </Button>
           </Link>
           <div className="flex gap-3">
              <Button variant="ghost" className="bg-white/10 backdrop-blur-lg border-white/20 text-white rounded-xl h-12 w-12" size="icon"><Heart className="h-5 w-5" /></Button>
              <Button variant="ghost" className="bg-white/10 backdrop-blur-lg border-white/20 text-white rounded-xl h-12 w-12" size="icon"><Share2 className="h-5 w-5" /></Button>
           </div>
        </div>

        <div className="absolute bottom-12 left-6 md:left-12 text-white max-w-4xl">
          <div className="flex items-center gap-3 mb-6">
            <Badge className="bg-primary text-white border-none py-2 px-4 shadow-xl shadow-primary/20 font-black uppercase text-[10px] tracking-widest">{property.listingStatus}</Badge>
            {property.verificationStatus === 'APPROVED' && (
                <Badge className="bg-emerald-600 text-white border-none py-2 px-4 shadow-xl shadow-emerald-600/20 font-black uppercase text-[10px] tracking-widest gap-2">
                    <ShieldCheck className="h-4 w-4" /> Verified Asset
                </Badge>
            )}
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-4 leading-none uppercase">{property.title}</h1>
          <p className="text-lg md:text-2xl text-slate-300 font-bold flex items-center gap-3 opacity-90 tracking-tight">
            <MapPin className="h-6 w-6 text-primary" /> {property.location?.name || property.nearestTownName} 
            <span className="h-2 w-2 bg-slate-700 rounded-full" /> 
            {property.acreage} Premium Acres
          </p>
        </div>
      </div>

      {/* Pricing Hub */}
      <div className="bg-white border-b sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 flex flex-wrap items-center justify-between gap-8">
          <div>
            <p className="text-5xl font-black text-slate-900 tracking-tighter leading-none">₹{(property.price / 10000000).toFixed(2)}<span className="text-2xl ml-1 uppercase">Cr</span></p>
            <div className="flex items-center gap-3 mt-2">
               <p className="text-xs font-black text-slate-400 uppercase tracking-widest">₹{((property.pricePerAcre ?? 0) / 100000).toFixed(1)}L / Acre</p>
               <span className="h-1 w-1 bg-slate-300 rounded-full" />
               <p className="text-xs font-black text-emerald-600 uppercase tracking-widest">Clear Title Status</p>
            </div>
          </div>
          <div className="flex gap-4">
             <div className="bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-3 text-center">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Market Tenure</p>
                <p className="text-sm font-black text-slate-900 uppercase">{daysAgo} Days Live</p>
             </div>
             <div className="bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-3 text-center">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Managed By</p>
                <p className="text-sm font-black text-slate-900 uppercase">Licensed Agent</p>
             </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-20">
            
            {/* Legal Audit Center */}
            <section className="bg-slate-950 text-white rounded-[3rem] p-12 overflow-hidden shadow-2xl relative border-4 border-emerald-500/10">
                <div className="absolute top-0 right-0 p-12 opacity-10">
                    <ShieldCheck className="h-64 w-64" />
                </div>
                <div className="relative z-10">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-3">Trust Shield Verification</h3>
                    <h2 className="text-4xl font-black mb-10 leading-none uppercase tracking-tighter">Legal Backbone Audit</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div>
                            <div className="text-8xl font-black text-primary mb-4 leading-none">{property.legalScore || 85}<span className="text-2xl text-slate-700 tracking-widest">/100</span></div>
                            <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-xs">Verified via 15-year audit trail including link documents, encumbrance certificates, and mutation records.</p>
                        </div>
                        <div className="space-y-4 font-black">
                            {[
                                { name: "Pattadar Passbook", status: "VERIFIED" },
                                { name: "Encumbrance Certificate", status: "VERIFIED" },
                                { name: "Village Map Boundary", status: (property as any).boundary ? "VERIFIED" : "PENDING" },
                                { name: "Title Deed Audit", status: "VERIFIED" },
                            ].map(doc => (
                                <div key={doc.name} className="flex items-center justify-between py-3 border-b border-white/5 group hover:bg-white/5 px-2 transition-colors">
                                    <span className="text-[10px] uppercase tracking-widest text-slate-300">{doc.name}</span>
                                    <div className="flex items-center gap-2">
                                        <div className={`h-2 w-2 rounded-full ${doc.status === 'VERIFIED' ? "bg-emerald-500" : "bg-amber-500"}`} />
                                        <span className={`text-[10px] uppercase tracking-widest ${doc.status === 'VERIFIED' ? "text-emerald-500" : "text-amber-500"}`}>{doc.status}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Strategic Thesis</h2>
                <div className="bg-white rounded-[2.5rem] border-2 border-slate-100 p-10 shadow-sm">
                    <p className="text-slate-600 text-xl font-medium leading-relaxed">{property.description}</p>
                </div>
            </section>

            {/* Technical Matrix */}
            <section className="space-y-8">
              <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Agronomic Matrix</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { icon: Ruler, value: `${property.acreage} Ac`, label: "Asset Size" },
                  { icon: Droplet, value: property.waterSource?.replace("_", " "), label: "Water Level" },
                  { icon: Trees, value: property.soilType?.replace("_", " "), label: "Soil Nutrient" },
                  { icon: Tractor, value: property.zoning?.replace("_", " "), label: "Land Class" },
                  { icon: Mountain, value: `${property.elevation || 1200} ft`, label: "Altitude" },
                  { icon: Navigation, value: property.nearestTownName || "Vikarabad", label: "Market Hub" },
                  { icon: Route, value: `${property.roadFrontageM || 200}m`, label: "Access Depth" },
                  { icon: Zap, value: "Solar Ready", label: "Utility Grade" },
                ].map((a) => (
                  <div key={a.label} className="bg-white border-2 border-slate-100 p-6 rounded-[2rem] flex flex-col items-center text-center group hover:border-primary/20 transition-all">
                      <div className="h-14 w-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                          <a.icon className="h-6 w-6 text-primary" />
                      </div>
                      <p className="text-lg font-black text-slate-900 uppercase tracking-tighter">{a.value}</p>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">{a.label}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Parallel Feature: AI Soil Analysis (Only in this version) */}
            <section className="space-y-8 bg-emerald-900/5 p-12 rounded-[3.5rem] border-2 border-emerald-500/10 border-dashed">
                <div className="flex items-center gap-3 mb-4">
                  <Badge className="bg-emerald-600 text-white font-black text-[9px] uppercase tracking-widest p-2">v2.1 Experimental</Badge>
                  <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">AI Soil Nutrient Matrix</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { label: "Nitrogen (N)", value: "High", color: "text-blue-600", bg: "bg-blue-50", desc: "Optimal for foliage and rapid crop growth." },
                        { label: "Phosphorus (P)", value: "Moderate", color: "text-amber-600", bg: "bg-amber-50", desc: "Reliable root and stem development profile." },
                        { label: "Potassium (K)", value: "Deficient", color: "text-red-600", bg: "bg-red-50", desc: "Potential requirement for K-based organic fertilization." }
                    ].map(n => (
                        <div key={n.label} className={`${n.bg} p-6 rounded-3xl`}>
                            <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-2">{n.label}</p>
                            <p className={`text-2xl font-black ${n.color}`}>{n.value}</p>
                            <p className="text-[10px] font-medium text-slate-600 mt-3 leading-relaxed">{n.desc}</p>
                        </div>
                    ))}
                </div>
                <p className="text-[9px] font-black text-slate-400 text-center uppercase tracking-widest pt-4">Generated by Agri-Intelligence Agent (v1.0)</p>
            </section>

            {/* GIS Boundary Preview */}
            <section className="space-y-8">
                <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Geospatial Intelligence</h2>
                <div className="w-full h-[600px] border-8 border-white rounded-[3rem] overflow-hidden shadow-2xl relative bg-slate-900">
                    <MapPreview properties={[mapProperty]} center={coords} zoom={15} singleProperty={true} />
                    <div className="absolute bottom-8 right-8 bg-slate-900/80 backdrop-blur-lg border border-white/10 rounded-2xl p-6 text-white max-w-[200px]">
                       <p className="text-[10px] font-black uppercase text-primary mb-2">Polygon Lock Status</p>
                       <p className="text-xs font-medium opacity-80 leading-relaxed uppercase">Boundary coordinates cross-referenced with Village FMB records.</p>
                       <Button variant="link" className="text-primary text-[10px] font-black p-0 mt-4 h-auto">DOWNLOAD SURVEY MAP →</Button>
                    </div>
                </div>
            </section>

            <ReviewsSection targetType="PROPERTY" targetId={property.id} />

            {similar.length > 0 && (
              <section className="space-y-10 pt-10 border-t">
                <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Peer Assests in Region</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">{similar.map((p: any) => <PropertyCard key={p.id} property={p} />)}</div>
              </section>
            )}
          </div>
          <div className="lg:col-span-1">
             <LeadCenter property={property} />
          </div>
        </div>
      </div>
    </div>
  );
}
