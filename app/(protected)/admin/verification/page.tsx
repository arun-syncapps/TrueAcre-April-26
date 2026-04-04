"use client";

import { useState } from "react";
import RBACWrapper from "@/components/auth/RBACWrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ShieldCheck, FileText, CheckCircle, XCircle, Clock, 
  ExternalLink, AlertTriangle, Eye, Scale, User, MapPin
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { seedProperties, formatPrice } from "@/lib/seedData";

export default function AdminVerificationPage() {
  const [activeTab, setActiveTab] = useState("pending");

  // Mock verification items
  const verificationQueue = [
    {
      id: "ver-1",
      propertyId: "prop-1",
      propertyName: "Premium Red Soil Plot near Vikarabad",
      owner: "Anitha Reddy",
      docs: [
        { type: "Pattadar Passbook", status: "PENDING", url: "#" },
        { type: "Encumbrance Certificate", status: "APPROVED", url: "#" },
        { type: "7/12 Extract", status: "PENDING", url: "#" }
      ],
      legalScore: 65,
      submittedAt: "2 hours ago",
      status: "PENDING"
    },
    {
      id: "ver-2",
      propertyId: "prop-3",
      propertyName: "High Yield Citrus Orchard near Warangal",
      owner: "Anitha Reddy",
      docs: [
        { type: "Title Deed", status: "PENDING", url: "#" },
        { type: "Soil Report", status: "PENDING", url: "#" }
      ],
      legalScore: 40,
      submittedAt: "5 hours ago",
      status: "IN_REVIEW"
    }
  ];

  return (
    <RBACWrapper allowedRoles={["SUPER_ADMIN", "VERIFIER"]}>
      <div className="min-h-screen bg-slate-50 font-sans">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                <ShieldCheck className="h-8 w-8 text-primary" /> Document Verification Center
              </h1>
              <p className="text-slate-500 mt-1">Review property legal documents and assign trust scores.</p>
            </div>
            <div className="flex gap-2">
              <Badge variant="outline" className="bg-white px-4 py-2 text-sm font-semibold flex gap-2 items-center">
                <Clock className="h-4 w-4 text-amber-500" /> 12 Pending Reviews
              </Badge>
            </div>
          </div>

          <Tabs defaultValue="pending" className="space-y-6" onValueChange={setActiveTab}>
            <TabsList className="bg-white border p-1 h-auto">
              <TabsTrigger value="pending" className="px-6 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-white">Pending</TabsTrigger>
              <TabsTrigger value="reviewed" className="px-6 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-white">Recently Reviewed</TabsTrigger>
              <TabsTrigger value="flagged" className="px-6 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-white text-red-600">Flagged</TabsTrigger>
            </TabsList>

            <TabsContent value="pending" className="space-y-6">
              {verificationQueue.map((item) => (
                <Card key={item.id} className="overflow-hidden border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="grid md:grid-cols-4 lg:grid-cols-5 h-full">
                    <div className="p-6 md:col-span-2 lg:col-span-2 border-r bg-white">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <Badge className="mb-2 bg-amber-100 text-amber-700 hover:bg-amber-100 flex gap-1 items-center w-fit">
                            <Clock className="h-3 w-3" /> {item.status}
                          </Badge>
                          <h3 className="text-lg font-bold text-slate-900 leading-snug">{item.propertyName}</h3>
                          <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-1">
                            <User className="h-3.5 w-3.5" /> Owner: <span className="font-semibold text-slate-700">{item.owner}</span>
                          </p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 mt-6">
                        <div className="bg-slate-50 p-3 rounded-lg border">
                          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Current Legal Score</p>
                          <p className="text-2xl font-black text-primary">{item.legalScore}/100</p>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-lg border">
                          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Submitted</p>
                          <p className="text-sm font-bold text-slate-700 mt-1">{item.submittedAt}</p>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap gap-2">
                        <Button size="sm" className="gap-2">
                          <Eye className="h-4 w-4" /> View Property
                        </Button>
                        <Button variant="outline" size="sm" className="gap-2">
                          <Scale className="h-4 w-4" /> Legal Framework
                        </Button>
                      </div>
                    </div>

                    <div className="p-6 md:col-span-2 lg:col-span-3 bg-slate-50/50">
                      <h4 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                        <FileText className="h-4 w-4 text-primary" /> Document Checklist & Verification
                      </h4>
                      <div className="space-y-3">
                        {item.docs.map((doc, idx) => (
                          <div key={idx} className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
                            <div className="flex items-center gap-3">
                              <div className={`p-2 rounded-lg ${doc.status === 'APPROVED' ? 'bg-green-50 text-green-600' : 'bg-slate-100 text-slate-400'}`}>
                                <FileText className="h-5 w-5" />
                              </div>
                              <div>
                                <p className="text-sm font-bold text-slate-900">{doc.type}</p>
                                <p className="text-xs text-slate-500">Uploaded on Mar 20, 2024</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <Badge variant="outline" className={`text-[10px] ${doc.status === 'APPROVED' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
                                {doc.status}
                              </Badge>
                              <div className="flex gap-1.5">
                                <Button size="icon" variant="ghost" className="h-8 w-8 hover:bg-slate-100"><ExternalLink className="h-4 w-4" /></Button>
                                {doc.status !== 'APPROVED' && (
                                  <>
                                    <Button size="icon" variant="ghost" className="h-8 w-8 text-green-600 hover:bg-green-50 hover:text-green-700"><CheckCircle className="h-4 w-4" /></Button>
                                    <Button size="icon" variant="ghost" className="h-8 w-8 text-red-600 hover:bg-red-50 hover:text-red-700"><XCircle className="h-4 w-4" /></Button>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col md:flex-row gap-4 items-center justify-between">
                        <div className="flex items-center gap-2 text-xs text-slate-500 italic">
                          <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                          Final verification will trigger &quot;TrueAcre Verified&quot; badge.
                        </div>
                        <div className="flex gap-3 w-full md:w-auto">
                          <Button variant="outline" className="flex-1 md:flex-none border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700">Flag listing</Button>
                          <Button className="flex-1 md:flex-none bg-green-600 hover:bg-green-700 text-white font-bold px-8">Final Approve</Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </RBACWrapper>
  );
}
