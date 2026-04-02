"use client";

import RBACWrapper from "@/components/auth/RBACWrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, Bell, TrendingUp, MapPin, Search, Eye, 
  BarChart3, ArrowUpRight, Compass, ShieldCheck, 
  Wallet, Rocket
} from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function BuyerDashboard() {
  return (
    <RBACWrapper allowedRoles={["BUYER", "CORPORATE_INVESTOR"]}>
      <div className="min-h-screen bg-slate-50 font-sans pb-20">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-black tracking-tighter text-slate-900">Investor Dashboard</h1>
              <p className="text-slate-500 font-medium">Tracking your farmland acquisitions and market opportunities.</p>
            </div>
            <Link href="/search">
              <Button className="bg-primary hover:bg-primary/90 text-white font-black text-xs uppercase tracking-widest px-6 h-12 shadow-lg shadow-primary/20 gap-2">
                <Compass className="h-4 w-4" /> Discover New Assets
              </Button>
            </Link>
          </div>

          {/* Core Analytics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Saved Assets", value: "12", sub: "3 new this week", icon: Heart, color: "text-red-500", bg: "bg-red-50" },
              { label: "Active Inquiries", value: "4", sub: "Avg response: 2h", icon: Rocket, color: "text-blue-500", bg: "bg-blue-50" },
              { label: "Alert Zones", value: "2", sub: "Vikarabad, Medak", icon: Bell, color: "text-amber-500", bg: "bg-amber-50" },
              { label: "Investment Power", value: "₹2.5 Cr", sub: "Pre-verified limit", icon: Wallet, color: "text-emerald-500", bg: "bg-emerald-50" },
            ].map((stat, i) => (
              <Card key={i} className="border-slate-200 shadow-sm">
                <CardContent className="p-5">
                  <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-4`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                  <p className="text-2xl font-black text-slate-900">{stat.value}</p>
                  <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest mb-1">{stat.label}</p>
                  <p className="text-[10px] font-bold text-slate-400">{stat.sub}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 border-slate-200 shadow-sm overflow-hidden">
              <CardHeader className="border-b bg-slate-50/50 pb-4">
                <CardTitle className="text-base font-black flex items-center gap-2">
                  <Heart className="h-4 w-4 text-red-500" /> Priority Wishlist
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-slate-100">
                  {[
                    { title: "Premium Red Soil Plot near Vikarabad", price: "₹1.5 Cr", yield: "12.5 Ac", status: "VERIFIED", img: "https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?q=80&w=128" },
                    { title: "Fertile Black Cotton Farmland", price: "₹3.2 Cr", yield: "25 Ac", status: "VERIFIED", img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=128" },
                    { title: "Organic Farm with Automated Drip", price: "₹2.1 Cr", yield: "8 Ac", status: "VERIFIED", img: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=128" },
                  ].map((item, i) => (
                    <div key={i} className="p-5 flex items-center gap-4 hover:bg-slate-50 transition-colors group cursor-pointer">
                      <img src={item.img} alt="" className="h-14 w-14 rounded-xl object-cover shrink-0 border border-slate-200" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <h4 className="font-bold text-sm text-slate-900 truncate">{item.title}</h4>
                          <ShieldCheck className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                        </div>
                        <p className="text-xs text-slate-500 font-bold">{item.yield} • <span className="text-primary">{item.price}</span></p>
                      </div>
                      <Link href="/search">
                        <Button variant="outline" size="sm" className="h-8 text-[11px] font-black group-hover:bg-primary group-hover:text-white transition-all">VIEW</Button>
                      </Link>
                    </div>
                  ))}
                </div>
                <div className="p-4 bg-slate-50 border-t flex justify-center">
                  <Link href="/dashboard/buyer/wishlist" className="text-[10px] font-black text-slate-400 hover:text-primary uppercase tracking-widest transition-colors flex items-center gap-1.5">
                    View Full Wishlist Assets <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="border-slate-200 shadow-sm bg-slate-900 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 p-3 opacity-10">
                  <TrendingUp className="h-20 w-20" />
                </div>
                <CardContent className="p-6 relative z-10">
                  <p className="text-[10px] uppercase font-black tracking-widest text-primary mb-2">Market Insight</p>
                  <h3 className="text-xl font-black mb-1">Vikarabad Cluster</h3>
                  <p className="text-xs text-slate-400 font-medium mb-4">Prices in this zone are up <span className="text-emerald-400">+15% YoY</span> due to the new highway expansion.</p>
                  <Button className="w-full bg-white/10 hover:bg-white/20 text-white border-white/10 text-[10px] font-black uppercase tracking-widest h-10 border">
                    Get Growth Report
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-slate-200 shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                    <Bell className="h-3.5 w-3.5" /> Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-slate-100">
                    {[
                      { action: "Price Drop", label: "Medak Hilltop Plot", time: "2h ago" },
                      { action: "Title Verified", label: "Warangal Citrus", time: "1d ago" },
                      { action: "New Matching", label: "8 Ac Organic medak", time: "2d ago" },
                    ].map((act, i) => (
                      <div key={i} className="px-5 py-3.5 flex justify-between items-center group cursor-pointer hover:bg-slate-50">
                        <div>
                          <p className="text-xs font-black text-slate-900">{act.action}</p>
                          <p className="text-[10px] text-slate-400 font-bold">{act.label}</p>
                        </div>
                        <span className="text-[10px] font-black text-slate-300">{act.time}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </RBACWrapper>
  );
}
