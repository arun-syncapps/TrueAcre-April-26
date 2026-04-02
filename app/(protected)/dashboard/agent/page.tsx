"use client";

import RBACWrapper from "@/components/auth/RBACWrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Users, Phone, Clock, CheckCircle, ArrowRight, 
  MapPin, Calendar, TrendingUp, Target, Rocket, 
  Wallet, ShieldCheck, Zap, Briefcase, ArrowUpRight
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function AgentDashboard() {
  const leads = [
    { name: "Rajesh Patel", property: "Premium Red Soil Vikarabad", budget: "₹1.5 Cr", status: "NEW", date: "2h ago", type: "INVESTOR" },
    { name: "Sneha Rao", property: "Medak Hilltop Plot", budget: "₹85L", status: "CONTACTED", date: "5h ago", type: "BUYER" },
    { name: "AgriInvest Co.", property: "Nalgonda Cotton Farm", budget: "₹3.2 Cr", status: "SITE_VISIT", date: "1d ago", type: "CORPORATE" },
    { name: "Vikram S.", property: "Vineyard Nashik", budget: "₹4.5 Cr", status: "NEGOTIATING", date: "2d ago", type: "INVESTOR" },
  ];

  const statusColors: Record<string, string> = {
    NEW: "bg-blue-100 text-blue-700",
    CONTACTED: "bg-amber-100 text-amber-700",
    SITE_VISIT: "bg-purple-100 text-purple-700",
    NEGOTIATING: "bg-cyan-100 text-cyan-700",
    CLOSED: "bg-green-100 text-green-700",
  };

  return (
    <RBACWrapper allowedRoles={["AGENT"]}>
      <div className="min-h-screen bg-slate-50 font-sans pb-20">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-black tracking-tighter text-slate-900 flex items-center gap-3">
                <Briefcase className="h-8 w-8 text-primary" /> Broker CRM Command
              </h1>
              <p className="text-slate-500 font-medium">Pipeline management for your verified property listings.</p>
            </div>
            <Link href="/post-property">
              <Button className="bg-primary hover:bg-primary/90 text-white font-black text-xs uppercase tracking-widest px-6 h-12 shadow-xl shadow-primary/20 gap-2">
                <Rocket className="h-4 w-4" /> Expand Portfolio
              </Button>
            </Link>
          </div>

          {/* CRM Analytics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Active Buyers", value: "84", sub: "12 high intent", icon: Users, color: "text-primary", bg: "bg-primary/5" },
              { label: "Pipeline Value", value: "₹24.8 Cr", sub: "+8% this month", icon: Wallet, color: "text-blue-500", bg: "bg-blue-50" },
              { label: "Conversion Rate", value: "32%", sub: "Top 5% in platform", icon: Target, color: "text-emerald-500", bg: "bg-emerald-50" },
              { label: "Commission Est.", value: "₹18.5L", sub: "Projected Q2", icon: Zap, color: "text-amber-500", bg: "bg-amber-50" },
            ].map((stat, i) => (
              <Card key={i} className="border-slate-200 shadow-sm border-t-4 border-t-transparent hover:border-t-primary transition-all">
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
                    <Rocket className="h-4 w-4 text-primary" /> Active Pipeline
                  </CardTitle>
                  <div className="flex gap-2">
                    {["NEW", "SITE_VISIT", "NEGOTIATING"].map(s => (
                       <Badge key={s} variant="outline" className="text-[9px] font-black uppercase border-slate-200 text-slate-400 px-2">{s}</Badge>
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-slate-100">
                  {leads.map((lead, i) => (
                    <div key={i} className="p-5 flex items-center gap-4 hover:bg-slate-50 transition-colors group cursor-pointer overflow-hidden">
                      <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-black text-sm tracking-tighter shrink-0 group-hover:scale-105 transition-transform">
                        {lead.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-sm text-slate-900 truncate uppercase tracking-tight leading-none">{lead.name}</h4>
                          <Badge className="h-4 text-[9px] font-black uppercase text-blue-600 bg-blue-50 border-none px-1.5">{lead.type}</Badge>
                        </div>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">re: <span className="text-slate-600 underline">{lead.property}</span></p>
                        <div className="flex items-center gap-3 mt-2 text-[10px] font-bold text-slate-500 uppercase tracking-tighter">
                          <span className="flex items-center gap-1"><Wallet className="h-2.5 w-2.5 text-primary" /> {lead.budget} budget</span>
                          <span className="h-1 w-1 bg-slate-200 rounded-full" />
                          <span className="flex items-center gap-1"><Clock className="h-2.5 w-2.5" /> Received {lead.date}</span>
                        </div>
                      </div>
                      <Badge className={`${statusColors[lead.status]} text-[10px] font-black uppercase shadow-none shrink-0 px-3 py-1`}>
                        {lead.status.replace("_", " ")}
                      </Badge>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-300 hover:text-primary group-hover:bg-primary group-hover:text-white transition-all shrink-0 rounded-lg">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  ))}
                </div>
                <div className="p-4 bg-slate-50 border-t text-center">
                  <Link href="/contact" className="text-[10px] font-black text-slate-400 hover:text-primary uppercase tracking-widest transition-colors flex items-center justify-center gap-1.5">
                    View Full Pipeline Dynamics <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="border-slate-200 shadow-sm bg-slate-900 text-white overflow-hidden group">
                 <CardHeader className="pb-2 bg-white/5 border-b border-white/5">
                   <CardTitle className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                     <Calendar className="h-3.5 w-3.5 text-primary" /> Deployment Schedule
                   </CardTitle>
                 </CardHeader>
                 <CardContent className="p-0">
                    <div className="divide-y divide-white/5">
                      {[
                        { title: "Site Visit: Vikarabad", time: "Today, 4:00 PM", name: "Rajesh Patel" },
                        { title: "Negotiation Call", time: "Tomorrow, 11:30 AM", name: "Vikram S." },
                        { title: "New Asset Onboarding", time: "Friday, 10:00 AM", name: "Medak Vendor" },
                      ].map((item, i) => (
                        <div key={i} className="px-5 py-4 hover:bg-white/5 transition-colors cursor-pointer group">
                           <p className="text-xs font-black text-primary uppercase tracking-tight">{item.title}</p>
                           <p className="text-[10px] text-white font-bold opacity-80 mt-0.5">{item.time}</p>
                           <p className="text-[9px] text-slate-500 font-black uppercase mt-1">Client: {item.name}</p>
                        </div>
                      ))}
                    </div>
                 </CardContent>
              </Card>

              <Card className="border-slate-200 shadow-sm overflow-hidden bg-white group hover:shadow-xl transition-all">
                <CardContent className="p-6">
                  <ShieldCheck className="h-10 w-10 text-emerald-500 mb-4" />
                  <h3 className="text-lg font-black tracking-tighter mb-2 underline decoration-primary decoration-4 underline-offset-4">RERA Compliance</h3>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed mb-6">Your license is valid until <span className="font-black text-slate-900 underline">Dec 2026</span>. Quarterly verification score: <span className="text-emerald-600 font-black">98/100</span>.</p>
                  <Button className="w-full bg-slate-100 hover:bg-primary hover:text-white text-slate-900 font-black text-[10px] tracking-widest h-11 uppercase transition-all shadow-none border-none">
                    Download Scorecard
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
