"use client";

import RBACWrapper from "@/components/auth/RBACWrapper";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  PlusCircle, MapPin, Search, Eye, BarChart3, 
  TrendingUp, Bell, ShieldCheck, User, Zap, 
  Settings, ChevronRight, Activity, MessageSquare, 
  ExternalLink, Target, Briefcase, Globe, Sparkles,
  Plus
} from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";

export default function SellerDashboard() {
  const stats = [
    { label: "Active Nodes", value: "03", icon: MapPin, color: "text-blue-500", bg: "bg-blue-50" },
    { label: "Lead Velocity", value: "15", icon: Target, color: "text-emerald-500", bg: "bg-emerald-50" },
    { label: "Trust Index", value: "92%", icon: ShieldCheck, color: "text-amber-500", bg: "bg-amber-50" },
  ];

  const inventory = [
    { title: "Red Soil Plot near Vikarabad Hub", price: "₹1.5 Cr", views: "2.4k", leads: "08", status: "VERIFIED", img: "https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?q=80&w=128" },
    { title: "Fertile Black Cotton Farmland", price: "₹3.2 Cr", views: "1.1k", leads: "04", status: "PENDING", img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=128" },
    { title: "Organic Farm with Automated Drip", price: "₹2.1 Cr", views: "4.9k", leads: "12", status: "VERIFIED", img: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=128" },
  ];

  const recentLeads = [
    { name: "Rahul S. Investments", role: "Corporate HNI", time: "25m ago", budget: "₹2-3 Cr", region: "Vikarabad" },
    { name: "Suresh K. Farms", role: "Direct Buyer", time: "4h ago", budget: "₹1.5 Cr", region: "Medak" },
    { name: "AgroCorp Ltd", role: "Institutional", time: "1d ago", budget: "₹10+ Cr", region: "Rangareddy" },
  ];

  return (
    <RBACWrapper allowedRoles={["SELLER", "AGENT", "CORPORATE_INVESTOR"]}>
      <div className="min-h-screen bg-white font-sans pb-20">
        <Navbar />
        <main className="max-w-[1400px] mx-auto px-6 pt-10 overflow-hidden animate-in fade-in duration-700">
          
          {/* Dashboard Header Hub (Compact) */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
             <div className="space-y-1">
                <h1 className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary leading-none">Asset Custodian Hub</h1>
                <h2 className="text-3xl font-black text-slate-900 tracking-tighter italic uppercase leading-none">Strategic Inventory Node</h2>
             </div>
             <div className="flex gap-3">
                <Button variant="outline" className="h-10 px-6 border-[0.5px] border-slate-200 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-slate-50 transition-all flex gap-3">
                  <BarChart3 className="h-4 w-4 text-slate-300" /> Export Yield Lexicon
                </Button>
                <Link href="/post-property">
                  <Button className="h-10 px-6 bg-slate-900 text-white border-none text-[10px] font-black uppercase tracking-widest rounded-xl shadow-xl hover:bg-primary transition-all flex gap-3">
                    <Plus className="h-4 w-4 text-primary" /> Post New Listing
                  </Button>
                </Link>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Left Column - Seller Profile Context (LinkedIn Style Sidebar Compact) */}
            <div className="md:col-span-12 lg:col-span-3 space-y-4 lg:sticky lg:top-24">
               <Card className="rounded-2xl overflow-hidden border-[0.5px] border-slate-200/60 shadow-xl bg-white group">
                  <div className="h-14 bg-slate-950 relative overflow-hidden">
                     <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-[size:15px_15px]" />
                     <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 h-14 w-14 rounded-xl border-2 border-white overflow-hidden shadow-2xl bg-white bg-[url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=128')] bg-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <CardContent className="pt-10 pb-6 px-4 text-center space-y-4">
                     <div>
                        <h3 className="font-black text-slate-900 tracking-tighter text-sm uppercase leading-none italic">Anitha Reddy</h3>
                        <p className="text-[8px] font-black text-slate-400 tracking-[0.2em] uppercase mt-2 italic opacity-60">Verified Institutional Seller</p>
                     </div>
                     <div className="pt-4 border-t border-slate-50">
                        <div className="flex flex-col items-center">
                           <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-2 italic opacity-40 leading-none">Regional Node Rank</span>
                           <Badge className="bg-primary/10 text-primary border-none font-bold text-[8px] px-3 py-1 uppercase tracking-widest rounded-md">Top 5% in Vikarabad</Badge>
                        </div>
                     </div>
                  </CardContent>
                  <div className="p-2 border-t border-slate-50">
                      <Button variant="ghost" className="w-full justify-start gap-3 h-9 text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-primary transition-all rounded-lg opacity-60 hover:opacity-100">
                         <Settings className="h-3.5 w-3.5" /> Node Authority
                      </Button>
                  </div>
               </Card>

               <Card className="rounded-2xl border-[0.5px] border-slate-200/60 shadow-sm bg-slate-50/50 p-5 space-y-5">
                  <h4 className="text-[9px] font-black uppercase text-slate-900 tracking-[0.3em] italic flex items-center gap-2 opacity-30">
                     <Briefcase className="h-3.5 w-3.5 text-primary" /> Asset Node Management
                  </h4>
                  <div className="space-y-4">
                     {[
                        { label: "Active Nodes", val: "03" },
                        { label: "Pending Vetting", val: "01" },
                        { label: "Successful Clears", val: "12" },
                     ].map((item) => (
                        <div key={item.label} className="flex justify-between items-center group cursor-pointer">
                           <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest italic group-hover:text-primary transition-colors opacity-60 group-hover:opacity-100">{item.label}</span>
                           <span className="text-[11px] font-black text-slate-900 italic tracking-tighter leading-none">{item.val}</span>
                        </div>
                     ))}
                  </div>
               </Card>
            </div>

            {/* Middle Column - Seller Feed / Listing Analytics (LinkedIn Style Center Compact) */}
            <div className="md:col-span-12 lg:col-span-6 space-y-6">
               
               {/* Regional Asset Velocity Stats (Tight) */}
               <Card className="rounded-2xl border-[0.5px] border-slate-200/60 shadow-sm bg-white overflow-hidden group">
                  <CardHeader className="p-4 border-b border-slate-50 flex flex-row items-center justify-between space-y-0">
                     <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-lg bg-slate-50 flex items-center justify-center text-primary border border-slate-100 group-hover:border-primary transition-colors"><TrendingUp className="h-4 w-4 opacity-30 group-hover:opacity-100" /></div>
                        <div>
                           <h3 className="text-[13px] font-black text-slate-900 tracking-tighter uppercase leading-none italic">Asset Yield Intelligence</h3>
                           <p className="text-[8px] font-bold text-slate-400 mt-1 uppercase tracking-widest opacity-40 italic leading-none">Live Regional Feedback Stream active</p>
                        </div>
                     </div>
                     <Badge className="bg-slate-950 text-white border-none py-1 px-3 font-black text-[8px] rounded-md tracking-widest shadow-xl uppercase">Active Handshake</Badge>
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

               {/* Active Listings Grid (Tightened) */}
               <div className="space-y-5">
                  <div className="flex items-center justify-between px-2">
                     <h2 className="text-[11px] font-black text-slate-900 tracking-[0.4em] uppercase italic flex items-center gap-3">
                        <Globe className="h-4 w-4 text-primary opacity-30" /> Tactical Node Inventory
                     </h2>
                     <Button variant="ghost" className="h-8 text-[9px] font-black uppercase tracking-widest text-slate-300 hover:text-primary transition-all gap-1.5 px-3">
                        Protocol Audit <ChevronRight className="h-3.5 w-3.5" />
                     </Button>
                  </div>
                  <div className="space-y-4">
                     {inventory.map((item, i) => (
                        <Card key={i} className="rounded-2xl border-[0.5px] border-slate-200/60 shadow-sm bg-white overflow-hidden group hover:shadow-xl hover:border-primary/20 transition-all active:scale-[0.99]">
                           <div className="p-4 flex flex-col md:flex-row gap-5 items-start md:items-center">
                              <div className="h-16 w-20 rounded-lg overflow-hidden shrink-0 border border-slate-100 shadow-xl relative group/img bg-slate-50">
                                 <img src={item.img} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-110" />
                                 <div className="absolute inset-0 bg-slate-950/10 group-hover/img:bg-transparent transition-colors" />
                              </div>
                              <div className="flex-1 min-w-0 space-y-1.5">
                                 <div className="flex items-center justify-between gap-4">
                                    <h4 className="text-[13px] font-black text-slate-900 uppercase tracking-tighter leading-none group-hover:text-primary transition-colors italic truncate">{item.title}</h4>
                                    <Badge variant="outline" className={`text-[7px] font-black border-none px-1.5 h-4 rounded-md tracking-widest ${item.status === 'VERIFIED' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>{item.status}</Badge>
                                 </div>
                                 <div className="flex items-center gap-6">
                                    <div className="flex items-center gap-4 opacity-40">
                                       <div className="flex items-center gap-1.5">
                                          <Eye className="h-3 w-3 text-slate-400" />
                                          <span className="text-[10px] font-black text-slate-900 italic leading-none">{item.views} Hits</span>
                                       </div>
                                       <div className="flex items-center gap-1.5">
                                          <MessageSquare className="h-3 w-3 text-slate-400" />
                                          <span className="text-[10px] font-black text-slate-900 italic leading-none">{item.leads} Leads</span>
                                       </div>
                                    </div>
                                    <p className="text-[13px] font-black text-primary italic leading-none tracking-tighter">{item.price}</p>
                                 </div>
                              </div>
                              <div className="flex gap-2 w-full md:w-auto mt-2 md:mt-0 pt-3 md:pt-0 border-t md:border-none border-slate-50">
                                 <Button variant="outline" className="flex-1 md:flex-initial h-9 px-5 font-black text-[9px] uppercase tracking-widest border-slate-100 rounded-xl hover:text-primary hover:border-primary transition-all">Optimize</Button>
                                 <Button size="icon" className="h-9 w-9 rounded-xl bg-slate-900 text-white hover:bg-primary border-none shadow-lg">
                                    <ExternalLink className="h-4 w-4" />
                                 </Button>
                              </div>
                           </div>
                        </Card>
                     ))}
                  </div>
               </div>
            </div>

            {/* Right Column - Buyer Lead Intelligence (LinkedIn Style Sidebar Compact) */}
            <div className="md:col-span-12 lg:col-span-3 space-y-4">
               <Card className="rounded-2xl border-[0.5px] border-slate-200/60 shadow-xl bg-white overflow-hidden group">
                  <CardHeader className="p-4 border-b border-slate-50 flex flex-row items-center justify-between space-y-0">
                     <h4 className="text-[10px] font-black uppercase text-slate-900 tracking-widest italic opacity-30 flex items-center gap-2 group-hover:opacity-60 transition-opacity">
                       <Activity className="h-3.5 w-3.5 text-primary" /> Active Inbound Node
                     </h4>
                     <Badge className="bg-primary/10 text-primary border-none text-[8px] font-black px-2 py-0.5 tracking-widest rounded-md">3 NEW</Badge>
                  </CardHeader>
                  <CardContent className="p-0">
                     <div className="divide-y divide-slate-50">
                        {recentLeads.map((lead, i) => (
                           <div key={i} className="p-5 hover:bg-slate-50/50 transition-all cursor-pointer group">
                              <div className="flex justify-between items-start mb-2">
                                 <div className="flex flex-col">
                                    <p className="text-[13px] font-black text-slate-900 group-hover:text-primary transition-all leading-none mb-1.5 italic uppercase">{lead.name}</p>
                                    <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest italic opacity-60 leading-none">{lead.role} • {lead.region}</p>
                                 </div>
                                 <span className="text-[8px] font-black text-slate-300 uppercase italic opacity-60">{lead.time}</span>
                              </div>
                              <div className="mt-3 bg-white border border-slate-50 p-3 rounded-lg group-hover:border-primary/20 transition-all shadow-sm">
                                 <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1 opacity-40 leading-none">Liquidity Context</p>
                                 <p className="text-sm font-black text-slate-900 italic tracking-tighter leading-none">{lead.budget}</p>
                              </div>
                              <Button className="w-full mt-4 h-8 bg-slate-50 text-slate-400 hover:bg-primary hover:text-white border-none rounded-lg text-[8px] font-black uppercase tracking-[0.2em] transition-all">Initialize Protocol</Button>
                           </div>
                        ))}
                     </div>
                  </CardContent>
                  <div className="p-2 bg-slate-50 border-t border-slate-50 text-center">
                      <Button variant="ghost" className="w-full h-8 text-[9px] font-black uppercase tracking-[0.3em] text-slate-300 hover:text-primary transition-all rounded-lg">Export Investor Metadata HUB →</Button>
                  </div>
               </Card>

               {/* Regional Market Intelligence Card (Tight) */}
               <Card className="bg-slate-950 text-white rounded-2xl border-none shadow-2xl overflow-hidden relative group p-6 space-y-6">
                  <div className="absolute inset-x-0 bottom-0 top-0 bg-gradient-to-br from-primary/20 to-transparent opacity-40 group-hover:scale-105 transition-transform duration-1000" />
                  <div className="relative z-10 space-y-4">
                     <div className="flex items-center gap-2.5 px-3 bg-white/5 rounded-lg border border-white/10 inline-flex py-1">
                        <Sparkles className="h-3.5 w-3.5 text-primary" />
                        <span className="text-[9px] font-bold uppercase tracking-widest text-primary">Node AI Insight</span>
                     </div>
                     <h3 className="text-xl font-black tracking-tighter italic uppercase leading-none">Yield Optimization</h3>
                     <p className="text-[11px] text-slate-400 leading-relaxed font-bold italic opacity-80">
                        Asset performance in <span className="text-white">Vikarabad</span> hubs is currently at its historical peak. Institutional liquid capital is concentrating on your <span className="text-primary italic">Red Soil</span> class clusters.
                     </p>
                     <Button className="w-full h-10 bg-white text-slate-900 hover:bg-primary hover:text-white border-none rounded-xl text-[9px] font-black uppercase tracking-widest shadow-xl transition-all active:scale-95 leading-none">Execute Node Priority Reset</Button>
                  </div>
               </Card>
            </div>
          </div>
        </main>
      </div>
    </RBACWrapper>
  );
}
