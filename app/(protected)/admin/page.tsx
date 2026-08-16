"use client";

import RBACWrapper from "@/components/auth/RBACWrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Users, MapPin, ShieldCheck, CheckCircle, XCircle, 
  AlertTriangle, BarChart3, TrendingUp, Settings, 
  Search, ExternalLink, MoreHorizontal 
} from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function AdminDashboard() {
  return (
    <RBACWrapper allowedRoles={["SUPER_ADMIN"]}>
      <div className="min-h-screen bg-slate-50 font-sans pb-20">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-black tracking-tighter text-slate-900">Platform Command Center</h1>
              <p className="text-slate-500 font-medium">Monitoring platform integrity and transaction flow.</p>
            </div>
            <div className="flex gap-4">
              <Button variant="outline" className="h-12 border-slate-200 font-black text-[10px] uppercase tracking-widest px-6 shadow-sm">Audit Engine</Button>
              <Button className="bg-primary hover:bg-primary/90 text-white font-black text-xs uppercase tracking-widest px-6 h-12 shadow-lg shadow-primary/20 gap-2">
                <Settings className="h-4 w-4" /> Global Settings
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Total Asset GV", value: "₹840 Cr", icon: BarChart3, color: "text-blue-500" },
              { label: "Vetted Sellers", value: "1,204", icon: ShieldCheck, color: "text-emerald-500" },
              { label: "Pending Vetting", value: "34", icon: AlertTriangle, color: "text-amber-500" },
              { label: "Failed Integrity", value: "12", icon: XCircle, color: "text-red-500" },
            ].map((stat, i) => (
              <Card key={i} className="border-slate-200 shadow-sm">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                    <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{stat.label}</span>
                  </div>
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-2 border-slate-200 shadow-sm overflow-hidden">
              <CardHeader className="border-b bg-slate-50/50 flex flex-row items-center justify-between">
                <CardTitle className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" /> Pending Asset Vetting List
                </CardTitle>
                <MoreHorizontal className="h-4 w-4 text-slate-400 cursor-pointer" />
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-slate-100">
                  {[
                    { asset: "Vikarabad Cluster A-2", vendor: "Rahul AgriCorp", date: "15m ago", priority: "HIGH" },
                    { asset: "Warangal South Plot", vendor: "Individual - Suresh", date: "2h ago", priority: "MEDIUM" },
                    { asset: "Medak Hilltop 12Ac", vendor: "GreenLand Ltd", date: "5h ago", priority: "HIGH" },
                    { asset: "Khammam Citrus Farm", vendor: "Meera Nair", date: "1d ago", priority: "LOW" },
                  ].map((item, i) => (
                    <div key={i} className="p-5 flex items-center gap-4 hover:bg-slate-50 transition-colors group cursor-pointer">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-1">
                          <h4 className="font-bold text-sm text-slate-900 truncate">{item.asset}</h4>
                          <span className={`text-[8px] font-black px-1.5 py-0.5 rounded ${item.priority === 'HIGH' ? 'bg-red-50 text-red-500' : 'bg-slate-100 text-slate-400'}`}>{item.priority}</span>
                        </div>
                        <p className="text-[10px] text-slate-500 font-bold uppercase">{item.vendor} • {item.date}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" className="h-9 px-3 text-emerald-600 hover:bg-emerald-50 border-emerald-100"><CheckCircle className="h-4 w-4" /></Button>
                        <Button variant="outline" className="h-9 px-3 text-red-600 hover:bg-red-50 border-red-100"><XCircle className="h-4 w-4" /></Button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-4 bg-slate-50 border-t flex justify-center text-center">
                  <Link href="/admin/vetting" className="text-[10px] font-black text-slate-400 hover:text-primary uppercase tracking-widest flex items-center gap-1.5 transition-colors">
                    Access Asset Audit Engine <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="border-slate-200 shadow-sm">
                <CardHeader className="pb-4 border-b border-slate-50">
                  <CardTitle className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                    <AlertTriangle className="h-3.5 w-3.5" /> Platform Integrity Monitor
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-slate-100">
                    {[
                      { node: "Node-1 Cluster Telangana", status: "HEALTHY", traffic: "High" },
                      { node: "Node-2 Audit Pipeline", status: "HEALTHY", traffic: "Steady" },
                      { node: "Node-3 GIS Latency", status: "WARNING", traffic: "Spiking" },
                    ].map((node, i) => (
                      <div key={i} className="px-5 py-4">
                        <div className="flex justify-between items-center mb-1">
                          <p className="text-xs font-bold text-slate-900">{node.node}</p>
                          <span className={`text-[9px] font-black px-1.5 py-0.5 rounded ${node.status === 'HEALTHY' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>{node.status}</span>
                        </div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">{node.traffic} traffic load</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-900 text-white p-6 rounded-xl shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10"><TrendingUp className="h-16 w-16" /></div>
                <div className="relative z-10">
                  <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-1 italic">Platform Insight</p>
                  <h3 className="text-2xl font-bold mb-4 tracking-tight">Growth Projection</h3>
                  <p className="text-xs text-white/50 leading-relaxed font-medium mb-6">User retention is up 12% in Telangana cluster. Expansion to Karnataka pending regulatory audit.</p>
                  <Button className="w-full bg-white/10 hover:bg-white/20 text-white font-black uppercase tracking-widest text-[10px] h-10 border-none">Global Logs</Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </RBACWrapper>
  );
}
