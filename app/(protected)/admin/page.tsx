"use client";

import RBACWrapper from "@/components/auth/RBACWrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ShieldAlert, Users, MapPin, AlertTriangle, CheckCircle, 
  Clock, FileText, ArrowUpRight, BarChart3, TrendingUp, 
  Activity, ShieldCheck, Zap
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function AdminDashboard() {
  return (
    <RBACWrapper allowedRoles={["SUPER_ADMIN", "VERIFIER"]}>
      <div className="min-h-screen bg-slate-50 font-sans">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-black tracking-tighter text-slate-900 flex items-center gap-3">
                <ShieldCheck className="h-8 w-8 text-primary" /> Admin Command Center
              </h1>
              <p className="text-sm text-slate-500 font-bold uppercase tracking-widest mt-1 opacity-70">Strategic Platform Oversight & Governance</p>
            </div>
            <div className="flex gap-2">
              <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-100 flex gap-2 items-center px-4 py-2 text-xs font-black">
                <Activity className="h-3.5 w-3.5 animate-pulse" /> Platform Status: HEALTHY
              </Badge>
            </div>
          </div>

          {/* System Critical Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { icon: MapPin, label: "Total Asset Value", value: "₹45.2 Cr", color: "text-primary", bg: "bg-primary/5", change: "+12.5%" },
              { icon: Users, label: "Total Platform Users", value: "4,891", color: "text-blue-500", bg: "bg-blue-50", change: "+8.2%" },
              { icon: ShieldAlert, label: "KYC Pending Review", value: "23", color: "text-amber-500", bg: "bg-amber-50", change: "-4" },
              { icon: Zap, label: "Avg Close Rate", value: "68%", color: "text-purple-500", bg: "bg-purple-50", change: "+5.1%" },
            ].map((stat) => (
              <Card key={stat.label} className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-5">
                  <div className="flex justify-between items-start mb-4">
                    <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center shrink-0`}>
                      <stat.icon className={`h-5 w-5 ${stat.color}`} />
                    </div>
                    <Badge variant="ghost" className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-1.5 py-0.5">
                      {stat.change} <TrendingUp className="h-2.5 w-2.5 ml-1" />
                    </Badge>
                  </div>
                  <p className="text-2xl font-black text-slate-900 tracking-tight">{stat.value}</p>
                  <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest mt-1">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Verification Queue */}
            <Card className="lg:col-span-2 border-slate-200 shadow-sm overflow-hidden">
              <CardHeader className="border-b bg-slate-50/50 pb-4">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-base font-black flex items-center gap-2">
                    <ShieldAlert className="h-4 w-4 text-amber-500" /> Critical Verification Queue
                  </CardTitle>
                  <Link href="/admin/verification">
                    <Button variant="ghost" size="sm" className="text-primary gap-1 text-[11px] font-black uppercase tracking-tighter">
                      Open Audit Center <ArrowUpRight className="h-3 w-3" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-slate-100">
                  {[
                    { type: "KYC", name: "Rajesh K. (Agent)", detail: "PAN + Aadhaar Uploaded", status: "PENDING", time: "2h ago", priority: "HIGH" },
                    { type: "Title", name: "Prop: Red Soil Plot, Vikarabad", detail: "Encumbrance Certificate", status: "IN_REVIEW", time: "5h ago", priority: "CRITICAL" },
                    { type: "KYC", name: "Sneha Rao (Buyer)", detail: "Proof of Identity", status: "PENDING", time: "1d ago", priority: "MEDIUM" },
                    { type: "Lead", name: "AgriInvest Co -> prop-2", detail: "Transaction Verification", status: "PENDING", time: "2d ago", priority: "LOW" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 p-5 hover:bg-slate-50 transition-colors cursor-pointer group">
                      <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0 group-hover:border-primary/30 group-hover:bg-primary/5 transition-all">
                        {item.type === "KYC" ? <Users className="h-5 w-5 text-primary" /> : item.type === "Lead" ? <Zap className="h-5 w-5 text-purple-500" /> : <FileText className="h-5 w-5 text-amber-600" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-sm text-slate-900 leading-none">{item.name}</p>
                          <Badge className={`text-[9px] h-4 font-black ${item.priority === 'CRITICAL' ? 'bg-red-50 text-red-600' : item.priority === 'HIGH' ? 'bg-amber-50 text-amber-600' : 'bg-slate-100 text-slate-500'}`}>
                            {item.priority}
                          </Badge>
                        </div>
                        <p className="text-xs text-slate-500 mt-1 font-medium">{item.detail}</p>
                      </div>
                      <div className="text-right shrink-0 px-4">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">{item.time}</p>
                        <Badge variant="outline" className={`mt-1 text-[9px] border-none px-0 ${item.status === 'IN_REVIEW' ? 'text-blue-600' : 'text-amber-600'}`}>
                          {item.status.replace("_", " ")}
                        </Badge>
                      </div>
                      <Button size="sm" variant="outline" className="h-8 text-[11px] font-bold group-hover:bg-primary group-hover:text-white transition-all">Review</Button>
                    </div>
                  ))}
                </div>
                <div className="p-4 bg-slate-50 border-t flex justify-center">
                  <Link href="/admin/users" className="text-[10px] font-black text-slate-400 hover:text-primary uppercase tracking-widest transition-colors flex items-center gap-1.5 ">
                    View all platform users <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Platform Activity */}
            <div className="space-y-6">
              <Card className="border-slate-200 shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-black flex items-center gap-2 uppercase tracking-widest text-slate-500">
                    <BarChart3 className="h-4 w-4" /> Activity Pulse
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <p className="text-[10px] uppercase font-black text-slate-400 mb-1">Page Views</p>
                      <p className="text-xl font-black text-slate-900">45.2K</p>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <p className="text-[10px] uppercase font-black text-slate-400 mb-1">Escrows</p>
                      <p className="text-xl font-black text-slate-900">12</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-primary/5 p-4 rounded-2xl border border-primary/10">
                    <Zap className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-xs font-bold text-slate-900">8 New Inquiries</p>
                      <p className="text-[10px] text-primary font-black uppercase">Last 60 Minutes</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-900 text-white border-none shadow-xl overflow-hidden relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-50" />
                <CardContent className="p-6 relative z-10">
                  <ShieldCheck className="h-8 w-8 text-primary mb-4" />
                  <h3 className="text-lg font-black tracking-tight mb-2">Advanced User Governance</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-6 font-medium">Manage global trust scores, role permissions, and platform security policies across all entities.</p>
                  <Link href="/admin/users">
                    <Button className="w-full bg-primary hover:bg-primary/90 text-white font-black text-xs uppercase tracking-widest h-12">
                      Access Governance Panel
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </RBACWrapper>
  );
}
