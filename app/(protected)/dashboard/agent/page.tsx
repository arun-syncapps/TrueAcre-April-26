"use client";

import RBACWrapper from "@/components/auth/RBACWrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Search, Eye, BarChart3, TrendingUp, Bell, ShieldCheck, User, MessageCircle, MoreHorizontal, ChevronRight, Activity, Zap } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";

export default function AgentDashboard() {
  return (
    <RBACWrapper allowedRoles["AGENT", "CORPORATE_INVESTOR"]}>
      <div className="min-h-screen bg-white font-sans pb-20">
        <Navbar />
        <div className="max-w-[1400px] mx-auto px-6 pt-10 overflow-hidden animate-in fade-in duration-700">
          
          {/* Dashboard Header Hub (Compact) */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
             <div className="space-y-1">
                <h1 className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary leading-none">Global Nodal Command</h1>
                <h2 className="text-3xl font-black text-slate-900 tracking-tighter italic uppercase leading-none">Agent Intelligence Center</h2>
             </div>
             <div className="flex gap-3">
                <Button variant="outline" className="h-10 px-6 border-[0.5px] border-slate-200 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-slate-50 transition-all flex gap-3">
                  <BarChart3 className="h-4 w-4 text-slate-300" /> Platform Matrix
                </Button>
                <Button className="h-10 px-6 bg-slate-900 text-white border-none text-[10px] font-black uppercase tracking-widest rounded-xl shadow-xl hover:bg-primary transition-all flex gap-3">
                  <Users className="h-4 w-4 text-primary" /> Manage Network Node
                </Button>
             </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {[
              { label: "Active CRM Leads", value: "48", sub: "12 new node links", icon: Users, color: "text-blue-500" },
              { label: "Asset Flow Views", value: "24.5k", sub: "+5% velocity", icon: Eye, color: "text-emerald-500" },
              { label: "Pipeline Liquidity", value: "₹45 Cr", sub: "Expected Q2 closure", icon: Zap, color: "text-amber-500" },
              { label: "Response Node", value: "1.5h", sub: "Elite performing tier", icon: MessageCircle, color: "text-primary" },
            ].map((stat, i) => (
              <Card key={i} className="border-[0.5px] border-slate-200/60 shadow-sm rounded-2xl group hover:border-primary/20 transition-all">
                <CardContent className="p-5 flex flex-col justify-between h-32">
                  <div className="flex items-center gap-3 mb-3 opacity-30 group-hover:opacity-100 transition-opacity">
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                    <span className="text-[9px] font-bold uppercase text-slate-400 tracking-widest leading-none">{stat.label}</span>
                  </div>
                  <div>
                    <p className="text-2xl font-black text-slate-900 italic tracking-tighter leading-none">{stat.value}</p>
                    <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest mt-1.5 opacity-60 leading-none">{stat.sub}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-2 border-[0.5px] border-slate-200/60 shadow-sm rounded-2xl overflow-hidden group">
              <CardHeader className="border-b border-slate-50 bg-slate-50/30 p-4 flex flex-row items-center justify-between space-y-0">
                <CardTitle className="text-[11px] font-black flex items-center gap-3 text-slate-900 uppercase tracking-[0.2em] leading-none italic">
                  <TrendingUp className="h-4 w-4 text-primary opacity-30 group-hover:opacity-100" /> Active Opportunity Pipeline protocol
                </CardTitle>
                <MoreHorizontal className="h-4 w-4 text-slate-300 cursor-pointer" />
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-slate-50">
                  {[
                    { buyer: "Kishore Varun", profile: "Corporate Investor", status: "NEGOTIATING", asset: "12Ac Vikarabad", value: "₹1.5 Cr", time: "15m ago" },
                    { buyer: "Suresh P.", profile: "Individual Buyer", status: "PENDING", asset: "8Ac Organic Plot", value: "₹0.8 Cr", time: "2h ago" },
                    { buyer: "AgriPrime LLC", profile: "Institutional", status: "CLOSING", asset: "45Ac Warangal", value: "₹12.2 Cr", time: "5h ago" },
                    { buyer: "Meera Nair", profile: "HNI Buyer", status: "REVIEWING", asset: "5Ac Citrus Farm", value: "₹2.1 Cr", time: "1d ago" },
                  ].map((lead, i) => (
                    <div key={i} className="p-4 flex items-center gap-5 hover:bg-slate-50/50 transition-all group/item cursor-pointer text-slate-900">
                      <div className="h-9 w-9 bg-slate-50 rounded-lg flex items-center justify-center shrink-0 border border-slate-100 group-hover/item:border-primary/20 transition-colors">
                        <User className="h-4.5 w-4.5 text-slate-300" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-black text-[13px] text-slate-900 truncate tracking-tighter uppercase italic leading-none group-hover/item:text-primary transition-all">{lead.buyer}</h4>
                        <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest mt-1.5 opacity-60 leading-none">{lead.profile} • <span className="text-slate-500">{lead.asset}</span></p>
                      </div>
                      <div className="text-right flex flex-col items-end gap-2">
                        <p className="text-[13px] font-black text-slate-900 leading-none italic tracking-tighter">{lead.value}</p>
                        <Badge variant="outline" className={`text-[7px] font-black uppercase tracking-[0.2em] px-1.5 h-4 border-none ${lead.status === 'CLOSING' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>{lead.status}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 bg-slate-50/30 border-t border-slate-50 flex justify-center text-center">
                  <Link href="/dashboard/agent/crm" className="text-[9px] font-black text-slate-300 hover:text-primary uppercase tracking-[0.3em] flex items-center gap-2 transition-all">
                    Access Nodal CRM Matrix <ChevronRight className="h-3 w-3" />
                  </Link>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="border-[0.5px] border-slate-200/60 shadow-xl rounded-2xl bg-white overflow-hidden group">
                <CardHeader className="p-4 border-b border-slate-50">
                  <CardTitle className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-900 flex items-center gap-3 leading-none italic opacity-40">
                    <Bell className="h-3.5 w-3.5 text-primary" /> Intelligence Logs
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-slate-50">
                    {[
                      { action: "Price Alert", label: "8 Ac Vikarabad Plot", meta: "Down ₹12L", time: "2h ago" },
                      { action: "Compliance", label: "Agent Verification ID", meta: "Action Required", time: "4h ago" },
                      { action: "New Matching", label: "Vikarabad Buyer", meta: "Matched 5 Assets", time: "1d ago" },
                    ].map((act, i) => (
                      <div key={i} className="px-5 py-4 hover:bg-slate-50/50 transition-all cursor-pointer group/log relative">
                        <div className="flex justify-between items-start mb-2">
                          <p className="text-[8px] font-black text-primary uppercase tracking-widest italic leading-none">{act.action}</p>
                          <span className="text-[8px] font-black text-slate-300 uppercase tracking-widest leading-none opacity-40">{act.time}</span>
                        </div>
                        <p className="text-[11px] font-bold text-slate-900 italic uppercase leading-none tracking-tight group-hover/log:text-primary transition-all">{act.label}</p>
                        <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest mt-1 opacity-40 leading-none">{act.meta}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <div className="p-2 border-t border-slate-50 bg-slate-50/30">
                  <Button variant="ghost" className="w-full h-8 text-[9px] font-black uppercase tracking-[0.4em] text-slate-300 hover:text-primary transition-all leading-none">Full Node Intel Log →</Button>
                </div>
              </Card>

              <Card className="bg-slate-950 text-white border-none shadow-2xl rounded-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-40 group-hover:scale-105 transition-transform duration-1000" />
                <CardContent className="p-8 relative z-10 space-y-6">
                  <div className="flex items-center gap-2 px-3 bg-white/5 rounded-lg border border-white/10 inline-flex py-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                    <span className="text-[9px] font-bold uppercase tracking-widest text-primary">Compliance Node</span>
                  </div>
                  <h3 className="text-xl font-black tracking-tighter uppercase italic leading-none">Institutional Vetting</h3>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-bold italic opacity-80">Your professional credentials are verified for all <span className="text-white">Telangana</span> districts. Action required for <span className="text-primary italic">Maharashtra</span> node.</p>
                  <Button className="w-full h-11 bg-white text-slate-900 border-none text-[9px] font-black uppercase tracking-widest rounded-xl hover:bg-primary hover:text-white transition-all shadow-xl">Update Node Credentials</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </RBACWrapper>
  );
}
// Fixed double curly brace in RBACWrapper call
