"use client";

import RBACWrapper from "@/components/auth/RBACWrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { seedProperties, seedLeads, formatPrice } from "@/lib/seedData";
import { Inbox, BarChart3, Edit, Eye, MapPin, MessageCircle, Calendar, TrendingUp, ArrowUpRight, Pencil, Scale, User, ShieldCheck } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function DashboardProfilePage() {
  const myListings = seedProperties.slice(0, 4);
  const myLeads = seedLeads;

  const leadStatusColors: Record<string, string> = {
    NEW: "bg-blue-50 text-blue-600 border-blue-100",
    CONTACTED: "bg-amber-50 text-amber-600 border-amber-100",
    SITE_VISIT_SCHEDULED: "bg-purple-50 text-purple-600 border-purple-100",
    NEGOTIATING: "bg-cyan-50 text-cyan-600 border-cyan-100",
    CLOSED_WON: "bg-emerald-50 text-emerald-600 border-emerald-100",
  };

  return (
    <RBACWrapper allowedRoles={["SELLER", "AGENT", "SUPER_ADMIN", "BUYER"]}>
      <div className="min-h-screen bg-slate-50 font-sans pb-20">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
            <div>
              <h1 className="text-3xl font-black tracking-tighter text-slate-900 flex items-center gap-3">
                <User className="h-8 w-8 text-primary" /> Profile & Intelligence
              </h1>
              <p className="text-slate-500 font-medium">Manage your listings, review leads, and track analytics.</p>
            </div>
            <div className="flex gap-4">
              <Button variant="outline" className="border-slate-200 h-12 px-6 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-slate-50 transition-all">
                <Scale className="h-4 w-4 mr-2" /> Legal Vault
              </Button>
              <Link href="/post-property">
                <Button className="bg-primary hover:bg-primary/95 text-white font-black text-xs uppercase tracking-widest px-6 h-12 shadow-lg shadow-primary/20 gap-2 rounded-xl transition-all">
                  <Edit className="h-4 w-4" /> Edit Profile
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid lg:grid-cols-5 gap-8">
            {/* Lead Inbox */}
            <Card className="lg:col-span-2 border-slate-200 shadow-sm rounded-2xl overflow-hidden bg-white">
              <CardHeader className="border-b bg-slate-50/50 p-6">
                <CardTitle className="text-sm font-black flex items-center gap-2 text-slate-900 uppercase tracking-widest">
                  <Inbox className="h-4 w-4 text-primary" /> Lead Intel Inbox
                  <Badge className="bg-primary text-white text-[9px] ml-auto px-2 py-0.5 font-black uppercase tracking-widest rounded shadow-sm">{myLeads.length} NEW</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-slate-100">
                  {myLeads.map((lead) => {
                    const prop = seedProperties.find(p => p.id === lead.propertyId);
                    return (
                      <div key={lead.id} className="p-6 hover:bg-slate-50 transition-all cursor-pointer group">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/5 flex items-center justify-center text-primary font-black text-xs">R</div>
                            <div>
                              <p className="text-sm font-bold text-slate-900 truncate">Rajesh Patel</p>
                              <p className="text-[10px] text-primary font-black uppercase tracking-widest">{lead.budget}</p>
                            </div>
                          </div>
                          <Badge className={`${leadStatusColors[lead.status] || "bg-slate-50 text-slate-400"} text-[8px] font-black uppercase tracking-widest border-none shadow-none`}>
                            {lead.status.replace(/_/g, " ")}
                          </Badge>
                        </div>
                        <p className="text-xs text-slate-500 font-medium leading-relaxed line-clamp-2 mb-3 bg-slate-50/50 p-2 rounded-lg border border-slate-100">{lead.message}</p>
                        <div className="flex items-center gap-3 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                          <MapPin className="h-3 w-3 text-primary" /> <span className="truncate max-w-[100px]">{prop?.title}</span>
                          <span className="ml-auto flex items-center gap-1.5"><Calendar className="h-3 w-3" /> {lead.createdAt}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Right Column: Listing Manager & Analytics */}
            <div className="lg:col-span-3 space-y-8">
              <Card className="border-slate-200 shadow-sm rounded-2xl overflow-hidden bg-white">
                <CardHeader className="border-b bg-slate-50/50 p-6">
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-sm font-black flex items-center gap-2 text-slate-900 uppercase tracking-widest">
                      <Edit className="h-4 w-4 text-primary" /> Asset Manager
                    </CardTitle>
                    <Link href="/post-property">
                      <Button variant="ghost" className="text-primary gap-1 text-[9px] font-black uppercase tracking-widest hover:bg-primary/5 px-3 rounded-lg h-8 transition-colors">
                        + New Listing
                      </Button>
                    </Link>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-slate-100">
                    {myListings.map((prop) => (
                      <div key={prop.id} className="flex items-center gap-4 p-6 hover:bg-slate-50 transition-all group cursor-pointer">
                        <img 
                          src={prop.image} 
                          alt="" 
                          className="w-20 h-14 rounded-lg object-cover shrink-0 border border-slate-100" 
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-sm text-slate-900 truncate uppercase tracking-tight">{prop.title}</p>
                          <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">{prop.acreage} Ac • <span className="text-primary font-black">{formatPrice(prop.price)}</span></p>
                        </div>
                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <div className="flex items-center gap-3 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                            <span className="flex items-center gap-1 hover:text-blue-500"><Eye className="h-3 w-3" /> {prop.viewCount}</span>
                            <span className="flex items-center gap-1 hover:text-emerald-500"><MessageCircle className="h-3 w-3" /> {prop.inquiryCount}</span>
                          </div>
                          <Badge className={`${prop.listingStatus === "ACTIVE" ? "bg-emerald-50 text-emerald-600" : "bg-slate-50 text-slate-400"} text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 border-none shadow-none`}>
                            {prop.listingStatus}
                          </Badge>
                        </div>
                        <Button variant="ghost" className="h-8 w-8 text-slate-300 hover:text-primary hover:bg-white border-none rounded-lg transition-all ml-1 p-0">
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Analytics Section */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "Views", value: "4,521", icon: Eye },
                  { label: "Clicks", value: "342", icon: ArrowUpRight },
                  { label: "Rate", value: "7.6%", icon: BarChart3 },
                  { label: "Leads", value: "18", icon: Inbox },
                ].map((m) => (
                  <Card key={m.label} className="border-slate-200 shadow-sm rounded-2xl">
                    <CardContent className="p-5">
                      <div className="h-8 w-8 rounded-lg bg-slate-50 flex items-center justify-center mb-3">
                         <m.icon className="h-4 w-4 text-primary" />
                      </div>
                      <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest">{m.label}</p>
                      <p className="text-xl font-bold text-slate-900 mt-1 tracking-tight">{m.value}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Identity Verification Banner */}
              <Card className="bg-slate-900 text-white border-none shadow-lg rounded-2xl relative overflow-hidden">
                 <CardContent className="p-8 relative z-10 flex flex-col md:flex-row items-center gap-6">
                   <div className="h-16 w-16 rounded-xl bg-primary flex items-center justify-center shrink-0 shadow-lg shadow-primary/20">
                      <ShieldCheck className="h-8 w-8 text-white" />
                   </div>
                   <div className="flex-1 text-center md:text-left">
                      <h3 className="text-xl font-black mb-2 uppercase tracking-tight">Institutional Vetting Required</h3>
                      <p className="text-slate-400 font-medium text-xs leading-relaxed max-w-lg">
                        Complete your identity audit to unlock high-limit listings and priority search placement.
                      </p>
                   </div>
                   <Button className="h-12 px-6 bg-primary hover:bg-primary/95 text-white font-black text-[10px] tracking-widest uppercase rounded-xl shadow-lg shadow-primary/20 shrink-0">
                      Verify Identity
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
