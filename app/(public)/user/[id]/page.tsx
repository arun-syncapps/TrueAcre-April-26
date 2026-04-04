import { seedUsers, getUserById, getPropertiesByOwner, getLeadsByAgent, formatPrice, seedLocations } from "@/lib/seedData";
import type { PropertySummary, MapProperty } from "@/types/property";
import { notFound } from "next/navigation";
import PropertyCard from "@/components/PropertyCard";
import MapPreview from "@/components/MapPreview";
import ReviewsSection from "@/components/ReviewsSection";
import Navbar from "@/components/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Star, Calendar, TrendingUp, Award, MapPin, Mail, Phone, Lock, MessageCircle, CheckCircle, BarChart3 } from "lucide-react";

export default async function PublicUserProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = getUserById(id);
  if (!user) return notFound();

  const inventory = getPropertiesByOwner(user.id);
  const leads = getLeadsByAgent(user.id);
  const location = seedLocations.find(l => l.id === user.locationId);
  const totalValue = inventory.reduce((sum, p) => sum + p.price, 0);
  const mapProperties = inventory.map(p => ({ ...p, coordinates: { lat: p.centerLat, lng: p.centerLng }, isTitleVerified: p.isTitleVerified }));

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar />

      {/* Agent Header */}
      <div className="bg-slate-900 pt-12 pb-20 text-white">
        <div className="max-w-6xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center md:items-start gap-8">
          <div className="relative shrink-0">
            <img src={user.image} alt={user.name} className="h-28 w-28 rounded-full border-4 border-slate-700 object-cover" />
            {user.trustScore >= 90 && (
              <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-green-500 border-2 border-slate-900 flex items-center justify-center">
                <ShieldCheck className="h-4 w-4 text-white" />
              </div>
            )}
          </div>

          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-2 flex-wrap">
              <h1 className="text-3xl font-bold">{user.name}</h1>
              <Badge className="bg-primary text-white text-xs">{user.role.replace("_", " ")}</Badge>
              {user.trustScore >= 80 && <Badge className="bg-green-600 text-white gap-1 text-xs"><ShieldCheck className="h-3 w-3" /> KYC Verified</Badge>}
            </div>
            <p className="text-slate-400 mb-5 max-w-xl">{user.bio}</p>
            {location && <p className="text-sm text-slate-500 flex items-center gap-1.5 justify-center md:justify-start"><MapPin className="h-3.5 w-3.5" /> Based in {location.name}, {location.state}</p>}

            <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-5">
              {[
                { icon: Star, label: "Trust Score", value: `${user.trustScore}/100`, color: "text-green-400" },
                { icon: Award, label: "Response Rate", value: `${user.responseRate}%`, color: "text-blue-400" },
                { icon: TrendingUp, label: "Deals Closed", value: `${leads.length * 12}`, color: "text-amber-400" },
                { icon: BarChart3, label: "Portfolio", value: formatPrice(totalValue), color: "text-cyan-400" },
                { icon: Calendar, label: "Member Since", value: "2021", color: "text-slate-300" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col items-center md:items-start">
                  <span className="text-[10px] text-slate-500 uppercase tracking-wide">{stat.label}</span>
                  <span className={`flex items-center gap-1 font-bold text-lg ${stat.color}`}>
                    <stat.icon className="h-4 w-4" /> {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Hub */}
          <Card className="w-full md:w-72 border-slate-700 bg-slate-800 text-slate-200 shadow-lg shrink-0">
            <CardContent className="p-5">
              <h3 className="font-semibold text-base mb-4 text-white">Contact Hub</h3>
              <div className="space-y-2.5">
                <Button className="w-full justify-start gap-2.5 text-sm font-medium" variant="outline">
                  <MessageCircle className="h-4 w-4" /> Send Message
                </Button>
                <Button className="w-full justify-start gap-2.5 bg-white text-slate-900 hover:bg-slate-100 text-sm font-medium">
                  <Lock className="h-4 w-4 text-green-600" /> Reveal Phone
                </Button>
                <Button className="w-full justify-start gap-2.5 text-sm font-medium" variant="outline">
                  <Phone className="h-4 w-4 text-green-500" /> WhatsApp
                </Button>
                <p className="text-[11px] text-slate-500 text-center mt-2">All communication is logged for fraud protection.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 -mt-8 relative z-10 pb-16 space-y-10">

        {/* Agent Inventory Map */}
        {inventory.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4">Active Property Map</h2>
            <div className="h-[400px] rounded-xl overflow-hidden border shadow-sm">
              <MapPreview properties={mapProperties as unknown as MapProperty[]} />
            </div>
          </section>
        )}

        {/* Inventory Grid */}
        <section>
          <div className="flex justify-between items-end mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Active Inventory</h2>
              <p className="text-sm text-slate-500 mt-1">{inventory.length} listings • Total value: {formatPrice(totalValue)}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {inventory.map(prop => (
              <PropertyCard key={prop.id} property={prop as unknown as PropertySummary} />
            ))}
          </div>
        </section>

        {/* Reviews */}
        <section>
          <ReviewsSection targetType="USER" targetId={user.id} initialReviews={[]} />
        </section>
      </div>
    </div>
  );
}
