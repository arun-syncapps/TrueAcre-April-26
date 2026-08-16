"use client";

import RBACWrapper from "@/components/auth/RBACWrapper";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Plus, BarChart3, Eye, Users, Zap, 
  CheckCircle2, ArrowUpRight, TrendingUp, Search, 
  Settings, ShieldCheck, ChevronRight, Sparkles,
  Bookmark, Info, Activity, User, MessageCircle,
  Clock, MapPin
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export default function BuyerDashboard() {
  const stats = [
    { label: "Asset Flow", value: "₹45 Cr", icon: Zap, color: "text-blue-600" },
    { label: "Discovery Hits", value: "2.4K", icon: Eye, color: "text-blue-600" },
    { label: "Regional Nodes", value: "12", icon: Users, color: "text-green-600" },
  ];

  const inventory = [
    { id: "prop-1", title: "Premium Red Soil Plot near Vikarabad", price: "₹1.5 Cr", yield: "12.5 Acres • Vikarabad", status: "ACTIVE", views: 1450, leads: 42, img: "https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?q=80&w=128" },
    { id: "prop-2", title: "Fertile Black Cotton Farmland for Cash Crops", price: "₹3.2 Cr", yield: "25 Acres • Nalgonda", status: "ACTIVE", views: 890, leads: 28, img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=128" },
  ];

  const notifications = [
    { type: "INQUIRY", text: "Rajesh Patel requested a topo survey for Prop-1", time: "2h ago", icon: MessageCircle, bg: "bg-blue-50", color: "text-blue-500" },
    { type: "MARKET", text: "Vikarabad land prices surged +1.2% this week", time: "5h ago", icon: TrendingUp, bg: "bg-emerald-50", color: "text-emerald-500" },
    { type: "KYC", text: "Identity verification successfully renewed", time: "1d ago", icon: ShieldCheck, bg: "bg-amber-50", color: "text-amber-500" },
  ];

  return (
    <RBACWrapper allowedRoles={["BUYER", "CORPORATE_INVESTOR", "AGENT", "SELLER"]}>
      <div className="max-w-[1400px] mx-auto px-6 pb-20 animate-in fade-in duration-700 pt-10">
        
        {/* Dashboard Header Hub (Compact) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
           <div className="space-y-1">
              <h1 className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary">Intelligence Command</h1>
              <h2 className="text-3xl font-black text-slate-900 tracking-tighter italic uppercase leading-none">Portfolio Node Monitor</h2>
           </div>
           <div className="flex gap-3">
              <Button variant="outline" className="h-10 px-6 border-[0.5px] border-slate-200 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-slate-50 transition-all flex gap-3">
                <BarChart3 className="h-4 w-4 text-slate-300" /> Export Analytic Lexicon
              </Button>
              <Link href="/post-property">
                <Button className="h-10 px-6 bg-slate-900 text-white border-none text-[10px] font-black uppercase tracking-widest rounded-xl shadow-xl hover:bg-primary transition-all flex gap-3">
                  <Plus className="h-4 w-4 text-primary" /> Post New Asset
                </Button>
              </Link>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left Column - User Intelligence (LinkedIn Style Sidebar Compact) */}
          <div className="md:col-span-12 lg:col-span-3 space-y-4 lg:sticky lg:top-24">
             <Card className="rounded-2xl overflow-hidden border-[0.5px] border-slate-200/60 shadow-xl bg-white group">
                <div className="h-14 bg-slate-950 relative overflow-hidden">
                   <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-[size:15px_15px]" />
                   <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 h-14 w-14 rounded-xl border-2 border-white overflow-hidden shadow-2xl bg-white bg-[url('https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=128')] bg-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <CardContent className="pt-10 pb-6 px-4 text-center space-y-4">
                   <div>
                      <h3 className="font-black text-slate-900 tracking-tighter text-sm uppercase leading-none italic">Ravi Goud</h3>
                      <p className="text-[8px] font-black text-slate-400 tracking-[0.2em] uppercase mt-2 italic opacity-60">Strategic Investor Node</p>
                   </div>
                   <div className="pt-4 border-t border-slate-50 space-y-4">
                      <div className="flex flex-col items-center">
                         <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-1 italic opacity-40">Maturity Intelligence</span>
                         <div className="flex items-center gap-1.5 text-primary">
                            <ShieldCheck className="h-3.5 w-3.5" />
                            <span className="text-[10px] font-black uppercase italic leading-none">Elite Tier 1</span>
                         </div>
                      </div>
                   </div>
                </CardContent>
                <div className="p-2 border-t border-slate-50">
                    <Link href="/(protected)/dashboard/profile">
                       <Button variant="ghost" className="w-full justify-start gap-3 h-9 text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-primary transition-all rounded-lg opacity-60 hover:opacity-100">
                          <Settings className="h-3.5 w-3.5" /> Node Config
                       </Button>
                    </Link>
                </div>
             </Card>

             <Card className="rounded-2xl border-[0.5px] border-slate-200/60 shadow-sm bg-slate-50/30 p-5 space-y-5">
                <h4 className="text-[9px] font-black uppercase text-slate-900 tracking-[0.3em] italic flex items-center gap-2 opacity-30">
                   <Bookmark className="h-3.5 w-3.5 text-primary" /> Active Hub Monitoring
                </h4>
                <div className="space-y-4">
                   {[
                      { label: "Bookmarked Hubs", val: "14" },
                      { label: "Market Alerts", val: "03" },
                      { label: "Institutional Links", val: "08" },
                   ].map((item) => (
                      <div key={item.label} className="flex justify-between items-center group cursor-pointer">
                         <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest italic group-hover:text-primary transition-colors opacity-60 group-hover:opacity-100">{item.label}</span>
                         <span className="text-[11px] font-black text-slate-900 italic tracking-tighter leading-none">{item.val}</span>
                      </div>
                   ))}
                </div>
             </Card>
          </div>

          {/* Middle Column - Activity Feed (LinkedIn Style Center Compact) */}
          <div className="md:col-span-12 lg:col-span-6 space-y-6">
             
             {/* Dynamic Performance Post (Tight) */}
             <Card className="rounded-2xl border-[0.5px] border-slate-200/60 shadow-sm bg-white overflow-hidden group">
                <CardHeader className="p-4 border-b border-slate-50 flex flex-row items-center justify-between space-y-0">
                   <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-lg bg-slate-50 flex items-center justify-center text-primary border border-slate-100 group-hover:border-primary transition-colors"><BarChart3 className="h-4 w-4 opacity-30 group-hover:opacity-100" /></div>
                      <div>
                         <h3 className="text-[13px] font-black text-slate-900 tracking-tighter uppercase leading-none italic">Portfolio Velocity Monitor</h3>
                         <p className="text-[8px] font-bold text-slate-400 mt-1 uppercase tracking-widest opacity-40 italic leading-none">Real-time Performance Node active</p>
                      </div>
                   </div>
                   <Badge className="bg-emerald-500 text-white border-none py-1 px-3 font-black text-[8px] rounded-md tracking-widest shadow-xl shadow-emerald-500/20 uppercase">+12% Yield Hub</Badge>
                </CardHeader>
                <CardContent className="p-0">
                   <div className="grid grid-cols-3 divide-x divide-slate-50">
                      {stats.map((s) => (
                         <div key={s.label} className="p-5 text-center group hover:bg-slate-50/50 transition-colors">
                            <p className="text-xl font-black text-slate-900 tracking-tighter mb-1 group-hover:scale-110 transition-transform italic leading-none">{s.value}</p>
                            <div className="inline-flex items-center gap-1.5 opacity-50">
                               <s.icon className={`h-2.5 w-2.5 ${s.color}`} />
                               <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest italic">{s.label}</span>
                            </div>
                         </div>
                      ))}
                   </div>
                </CardContent>
             </Card>

             {/* Managed Assets List (Tightened) */}
             <div className="space-y-5">
                <div className="flex items-center justify-between px-2">
                   <h2 className="text-[11px] font-black text-slate-900 tracking-[0.4em] uppercase italic flex items-center gap-3">
                      <Activity className="h-4 w-4 text-primary opacity-30" /> Managed Inventory Feed
                   </h2>
                   <Badge variant="outline" className="text-slate-300 border-slate-100 font-bold uppercase text-[8px] tracking-widest rotate-2">{inventory.length} Node(s)</Badge>
                </div>
                <div className="space-y-4">
                   {inventory.map((item) => (
                     <Card key={item.id} className="rounded-2xl border-[0.5px] border-slate-200/60 shadow-sm bg-white overflow-hidden group hover:shadow-xl hover:border-primary/20 transition-all active:scale-[0.99]">
                        <div className="p-4 flex flex-col md:flex-row gap-5 items-start md:items-center">
                           <div className="h-16 w-20 rounded-lg overflow-hidden shrink-0 border border-slate-100 shadow-xl relative group/img">
                              <img src={item.img} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-110" />
                              <div className="absolute inset-0 bg-slate-950/20 group-hover/img:bg-transparent transition-colors" />
                           </div>
                           <div className="flex-1 min-w-0 space-y-1.5">
                               <div>
                                  <h4 className="text-[13px] font-black text-slate-900 uppercase tracking-tighter leading-none group-hover:text-primary transition-colors italic">{item.title}</h4>
                                  <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-1.5 italic opacity-40 leading-none">{item.yield}</p>
                               </div>
                               <div className="flex items-center gap-6">
                                  <div className="flex items-center gap-4">
                                     <div className="flex items-center gap-1.5 opacity-40">
                                        <Eye className="h-3 w-3 text-slate-400" />
                                        <span className="text-[10px] font-black text-slate-900 italic tracking-tighter leading-none">{item.views.toLocaleString()}</span>
                                     </div>
                                     <div className="flex items-center gap-1.5 opacity-40">
                                        <MessageCircle className="h-3 w-3 text-slate-400" />
                                        <span className="text-[10px] font-black text-slate-900 italic tracking-tighter leading-none">{item.leads}</span>
                                     </div>
                                  </div>
                                  <p className="text-[13px] font-black text-primary italic leading-none tracking-tighter">{item.price}</p>
                               </div>
                           </div>
                           <div className="flex items-center gap-2 w-full md:w-auto mt-2 md:mt-0 pt-3 md:pt-0 border-t md:border-none border-slate-50">
                              <Button className="flex-1 md:flex-initial h-9 px-5 font-black text-[9px] uppercase tracking-widest bg-slate-900 text-white rounded-xl shadow-lg border-none hover:bg-primary transition-all">Manage Node</Button>
                              <Button variant="outline" size="icon" className="h-9 w-9 rounded-xl border-slate-100 text-slate-300 hover:text-primary hover:border-primary transition-all">
                                 <ArrowUpRight className="h-4 w-4" />
                              </Button>
                           </div>
                        </div>
                     </Card>
                   ))}
                </div>
             </div>
          </div>

          {/* Right Column - Intelligence Feed (LinkedIn Style Sidebar Compact) */}
          <div className="md:col-span-12 lg:col-span-3 space-y-4">
             <Card className="rounded-2xl border-[0.5px] border-slate-200/60 shadow-xl bg-white overflow-hidden group">
                <CardHeader className="p-4 border-b border-slate-50 flex flex-row items-center justify-between space-y-0">
                   <h4 className="text-[10px] font-black uppercase text-slate-900 tracking-widest italic opacity-30 flex items-center gap-2 group-hover:opacity-60 transition-opacity">
                     <Info className="h-3.5 w-3.5 text-primary" /> Command Hub Intel
                   </h4>
                   <Badge variant="outline" className="bg-slate-50 text-[7px] font-black px-1.5 py-0.5 border-slate-100 text-slate-400 tracking-widest rounded-md">LIVE NODE</Badge>
                </CardHeader>
                <CardContent className="p-5 space-y-6">
                   {notifications.map((notif, i) => (
                      <div key={i} className="flex gap-4 group cursor-pointer relative">
                         {i < notifications.length - 1 && <div className="absolute left-4 top-10 bottom-[-16px] w-[0.5px] bg-slate-100 group-hover:bg-primary/20 transition-colors" />}
                         <div className={`h-8 w-8 min-w-[32px] rounded-lg ${notif.bg} flex items-center justify-center ${notif.color} border border-slate-100 group-hover:scale-105 transition-transform z-10 opacity-60 group-hover:opacity-100`}>
                            <notif.icon className="h-3.5 w-3.5" />
                         </div>
                         <div className="flex-1 min-w-0 space-y-1">
                            <p className="text-[11px] font-bold text-slate-700 leading-tight group-hover:text-primary transition-all italic opacity-80 group-hover:opacity-100">{notif.text}</p>
                            <div className="flex items-center gap-2 opacity-30 group-hover:opacity-60 transition-opacity">
                               <Clock className="h-2.5 w-2.5" />
                               <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest italic">{notif.time}</span>
                            </div>
                         </div>
                      </div>
                   ))}
                </CardContent>
                <div className="p-2 bg-slate-50 border-t border-slate-50 text-center">
                    <Button variant="ghost" className="w-full h-8 text-[9px] font-black uppercase tracking-[0.3em] text-slate-300 hover:text-primary transition-all rounded-lg">Protocol Log Feed →</Button>
                </div>
             </Card>

             {/* Strategic Opportunity Card (Tight) */}
             <Card className="rounded-2xl border-[0.5px] border-slate-200/60 shadow-sm bg-slate-50/50 p-4 space-y-4 hover:border-primary/20 transition-all cursor-pointer group/node">
                <div className="h-28 w-full rounded-xl overflow-hidden bg-white relative shadow-2xl border-[0.5px] border-slate-100">
                    <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=400" className="w-full h-full object-cover transition-transform duration-1000 group-hover/node:scale-110 grayscale-[0.5] group-hover/node:grayscale-0" alt="" />
                    <div className="absolute inset-x-0 bottom-0 top-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
                    <div className="absolute bottom-3 left-3 right-3 flex flex-col">
                       <span className="text-[11px] font-black text-white italic tracking-tighter leading-none uppercase">Vikarabad Prime Node</span>
                       <span className="text-[7px] font-bold text-emerald-400 uppercase tracking-[0.2em] mt-1 italic leading-none opacity-80">+14.2% Growth Protocol</span>
                    </div>
                </div>
                <div className="space-y-2">
                   <p className="text-[8px] font-black uppercase tracking-widest text-primary italic leading-none opacity-40">Nodal Referral Opportunity</p>
                   <h5 className="text-[12px] font-black text-slate-900 tracking-tight leading-snug italic uppercase">Institutional chili farm cluster available for node acquisition.</h5>
                </div>
                <Button className="w-full h-9 bg-white border border-slate-100 text-slate-900 hover:bg-slate-950 hover:text-white rounded-xl text-[9px] font-black uppercase tracking-widest transition-all shadow-sm">Review Intelligence Dossier</Button>
             </Card>
          </div>
        </div>
      </div>
    </RBACWrapper>
  );
}
