"use client";

import RBACWrapper from "@/components/auth/RBACWrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, Eye, Phone, MapPin, Plus, 
  IndianRupee, ArrowUpRight, MessageSquare, 
  Users, BarChart3, ShieldCheck, Zap
} from "lucide-react";
import { seedProperties, formatPrice } from "@/lib/seedData";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function SellerDashboard() {
  const myListings = seedProperties.slice(0, 3);

  return (
    <RBACWrapper allowedRoles={["SELLER", "AGENT"]}>
      <div className="min-h-screen bg-slate-50 font-sans pb-20">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-black tracking-tighter text-slate-900 flex items-center gap-3">
                <BarChart3 className="h-8 w-8 text-primary" /> Sales Commander
              </h1>
              <p className="text-slate-500 font-medium">Managing your agricultural asset portfolio and buyer flow.</p>
            </div>
            <Link href="/post-property">
              <Button className="bg-slate-900 hover:bg-slate-800 text-white font-black text-xs uppercase tracking-widest px-6 h-12 shadow-xl shadow-slate-900/20 gap-2">
                <Plus className="h-4 w-4" /> Post New Asset
              </Button>
            </Link>
          </div>

          {/* Performance Tier */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Portfolio Value", value: "₹6.8 Cr", sub: "3 active listings", icon: IndianRupee, color: "text-primary", bg: "bg-primary/5" },
              { label: "Asset Views", value: "1,247", sub: "+12.5% vs LW", icon: Eye, color: "text-blue-500", bg: "bg-blue-50" },
              { label: "Buying Leads", value: "34", sub: "12 unread", icon: Users, color: "text-emerald-500", bg: "bg-emerald-50" },
              { label: "Avg. Interest", value: "HIGH", sub: "Based on pings", icon: Zap, color: "text-amber-500", bg: "bg-amber-50" },
            ].map((stat, i) => (
              <Card key={i} className="border-slate-200 shadow-sm border-b-2 border-b-transparent hover:border-b-primary transition-all">
                <CardContent className="p-5">
                  <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-4`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                  <p className="text-2xl font-black text-slate-900 tracking-tight">{stat.value}</p>
                  <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest mb-1">{stat.label}</p>
                  <p className="text-[10px] font-bold text-slate-400 opacity-70">{stat.sub}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 border-slate-200 shadow-sm overflow-hidden bg-white">
              <CardHeader className="border-b bg-slate-50/50 pb-4">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-base font-black flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" /> Active Inventory
                  </CardTitle>
                  <Link href="/dashboard/seller/listings">
                    <Button variant="ghost" size="sm" className="text-primary gap-1 text-[11px] font-black uppercase">
                      Manage All <ArrowUpRight className="h-3 w-3" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-slate-100">
                  {myListings.map((prop, i) => (
                    <div key={prop.id} className="p-5 flex items-center gap-4 hover:bg-slate-50 transition-colors group cursor-pointer">
                      <div className="h-16 w-20 rounded-xl bg-cover bg-center shrink-0 border border-slate-200" style={{ backgroundImage: `url(${prop.image})` }} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-bold text-sm text-slate-900 truncate leading-none uppercase tracking-tight">{prop.title}</h4>
                          <Badge variant="ghost" className="h-4 text-[9px] font-black uppercase text-emerald-600 bg-emerald-50 px-1.5">{prop.listingStatus}</Badge>
                        </div>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{prop.acreage} Acres • {prop.nearestTownName}</p>
                        <p className="text-xs font-bold text-primary mt-1">{formatPrice(prop.price)}</p>
                      </div>
                      <div className="text-right hidden md:block px-4">
                        <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                          <Eye className="h-3 w-3" /> <span className="text-[10px] font-black">{prop.viewCount}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-400">
                          <MessageSquare className="h-3 w-3" /> <span className="text-[10px] font-black">{prop.inquiryCount}</span>
                        </div>
                      </div>
                      <Link href={`/property/${prop.id}`}>
                        <Button variant="outline" size="sm" className="h-8 text-[11px] font-black group-hover:bg-primary group-hover:text-white transition-all px-4">EDIT</Button>
                      </Link>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="border-slate-200 shadow-sm overflow-hidden">
                <CardHeader className="pb-2 bg-slate-50 border-b">
                  <CardTitle className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                    <TrendingUp className="h-3.5 w-3.5 text-primary" /> Rapid Inquiries
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-slate-100">
                    {[
                      { name: "Rajesh Patel", target: "prop-1", budget: "₹1.5 Cr", time: "2h ago", role: "INVESTOR" },
                      { name: "AgriInvest Co.", target: "prop-2", budget: "₹3.0 Cr", time: "5h ago", role: "CORPORATE" },
                      { name: "Sneha Rao", target: "prop-1", budget: "₹1.4 Cr", time: "1d ago", role: "BUYER" },
                    ].map((inq, i) => (
                      <div key={i} className="p-5 hover:bg-slate-50 transition-colors group cursor-pointer overflow-hidden relative">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-black text-xs tracking-tighter">
                            {inq.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-xs font-black text-slate-900 uppercase tracking-tight">{inq.name}</p>
                            <p className="text-[9px] text-primary font-bold uppercase tracking-widest">{inq.role}</p>
                          </div>
                          <span className="ml-auto text-[9px] font-black text-slate-300 uppercase tracking-tighter shrink-0">{inq.time}</span>
                        </div>
                        <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 group-hover:bg-white group-hover:border-primary/20 transition-all">
                          <p className="text-[10px] font-bold text-slate-500 mb-1">Inquiry for: <span className="text-slate-900">{inq.target}</span></p>
                          <div className="flex justify-between items-center">
                            <span className="text-xs font-black text-slate-900 tracking-tighter">{inq.budget} Budget</span>
                            <Button size="sm" variant="ghost" className="h-6 text-[9px] font-black text-primary p-0">RESPOND →</Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 bg-slate-50 border-t text-center">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Connect with 34 Prospective Buyers</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-indigo-600 text-white border-none shadow-xl overflow-hidden group">
                 <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                   <ShieldCheck className="h-20 w-20" />
                 </div>
                 <CardContent className="p-6 relative z-10">
                   <p className="text-[10px] font-black uppercase tracking-widest text-indigo-200 mb-2">Trust Advantage</p>
                   <h3 className="text-xl font-black mb-2 leading-tight tracking-tight">Boost Trust Score</h3>
                   <p className="text-xs text-indigo-100 font-medium mb-4 tracking-wide leading-relaxed">Verified listings close <span className="font-black text-white underline">3x faster</span>. Complete your legal document audit today.</p>
                   <Button className="w-full bg-white text-indigo-600 hover:bg-indigo-50 font-black text-[10px] tracking-widest h-10 uppercase">
                     Verify Documents
                   </Button>
                 </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </RBACWrapper>
  );
}
