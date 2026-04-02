"use client";

import RBACWrapper from "@/components/auth/RBACWrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { seedProperties, seedLeads, formatPrice } from "@/lib/seedData";
import { Inbox, BarChart3, Edit, Eye, MapPin, MessageCircle, Calendar, TrendingUp, ArrowUpRight, Pencil } from "lucide-react";
import Link from "next/link";

export default function DashboardProfilePage() {
  const myListings = seedProperties.slice(0, 4);
  const myLeads = seedLeads;

  const leadStatusColors: Record<string, string> = {
    NEW: "bg-blue-100 text-blue-700",
    CONTACTED: "bg-amber-100 text-amber-700",
    SITE_VISIT_SCHEDULED: "bg-purple-100 text-purple-700",
    NEGOTIATING: "bg-cyan-100 text-cyan-700",
    CLOSED_WON: "bg-green-100 text-green-700",
  };

  return (
    <RBACWrapper allowedRoles={["SELLER", "AGENT", "SUPER_ADMIN"]}>
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-1">Profile Dashboard</h2>
      <p className="text-sm text-slate-500 mb-8">Manage your listings, review leads, and track performance analytics.</p>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Lead Inbox */}
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader className="border-b bg-slate-50/50 pb-4">
              <CardTitle className="text-base flex items-center gap-2">
                <Inbox className="h-4 w-4 text-primary" /> Lead Inbox
                <Badge className="bg-primary text-white text-[10px] ml-auto">{myLeads.length} active</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {myLeads.map((lead) => {
                  const prop = seedProperties.find(p => p.id === lead.propertyId);
                  return (
                    <div key={lead.id} className="p-4 hover:bg-slate-50 transition-colors cursor-pointer">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">R</div>
                          <div>
                            <p className="text-sm font-semibold text-slate-900">Rajesh Patel</p>
                            <p className="text-[11px] text-slate-500">Budget: {lead.budget}</p>
                          </div>
                        </div>
                        <Badge className={`${leadStatusColors[lead.status] || "bg-slate-100 text-slate-600"} text-[10px] shadow-none`}>
                          {lead.status.replace(/_/g, " ")}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-600 line-clamp-2 mb-2">{lead.message}</p>
                      <div className="flex items-center gap-2 text-[11px] text-slate-400">
                        <MapPin className="h-3 w-3" /> Re: {prop?.title?.substring(0, 30)}...
                        <span className="ml-auto">{lead.createdAt}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Listing Manager */}
        <div className="lg:col-span-3 space-y-6">
          <Card>
            <CardHeader className="border-b bg-slate-50/50 pb-4">
              <div className="flex justify-between items-center">
                <CardTitle className="text-base flex items-center gap-2"><Edit className="h-4 w-4 text-primary" /> Listing Manager</CardTitle>
                <Link href="/post-property"><Button size="sm" className="text-xs gap-1">+ Add Listing</Button></Link>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {myListings.map((prop) => (
                  <div key={prop.id} className="flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors">
                    <div className="w-20 h-14 rounded-lg bg-cover bg-center shrink-0 border" style={{ backgroundImage: `url(${prop.image})` }} />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-slate-900 truncate">{prop.title}</p>
                      <p className="text-xs text-slate-500">{prop.acreage} Acres • {prop.nearestTownName} • {formatPrice(prop.price)}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <div className="flex items-center gap-3 text-xs text-slate-500">
                        <span className="flex items-center gap-0.5"><Eye className="h-3 w-3" /> {prop.viewCount}</span>
                        <span className="flex items-center gap-0.5"><MessageCircle className="h-3 w-3" /> {prop.inquiryCount}</span>
                      </div>
                      <Badge className={`text-[10px] shadow-none ${prop.listingStatus === "ACTIVE" ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-600"}`}>
                        {prop.listingStatus}
                      </Badge>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-primary shrink-0">
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Performance Analytics */}
          <Card>
            <CardHeader className="border-b bg-slate-50/50 pb-4">
              <CardTitle className="text-base flex items-center gap-2"><BarChart3 className="h-4 w-4 text-primary" /> Performance (Last 30 Days)</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-4 gap-4">
                {[
                  { label: "Impressions", value: "4,521", change: "+12%", positive: true },
                  { label: "Property Clicks", value: "342", change: "+8%", positive: true },
                  { label: "Click Rate", value: "7.6%", change: "-0.4%", positive: false },
                  { label: "Leads Generated", value: "18", change: "+22%", positive: true },
                ].map((m) => (
                  <div key={m.label} className="bg-slate-50 p-4 rounded-lg">
                    <p className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">{m.label}</p>
                    <p className="text-xl font-bold text-slate-900 mt-1">{m.value}</p>
                    <p className={`text-xs font-medium mt-0.5 ${m.positive ? "text-green-600" : "text-red-500"}`}>
                      {m.change}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </RBACWrapper>
  );
}
