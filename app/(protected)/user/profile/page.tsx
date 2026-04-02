"use client";

import RBACWrapper from "@/components/auth/RBACWrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { User, Mail, Phone, MapPin, ShieldCheck, Camera, Save, Bell, Globe, Languages, Eye, Lock, Trash2, AlertCircle, CheckCircle } from "lucide-react";
import { useSession } from "next-auth/react";
import { track } from "@/lib/analytics";
import Link from "next/link";

const languages = [
  { id: "ENGLISH", label: "English" },
  { id: "TELUGU", label: "తెలుగు" },
  { id: "HINDI", label: "हिन्दी" },
  { id: "KANNADA", label: "ಕನ್ನಡ" },
  { id: "MARATHI", label: "मराठी" },
  { id: "TAMIL", label: "தமிழ்" },
];

export default function UserProfile() {
  const { data: session } = useSession();
  const userName = session?.user?.name || "Arun Varma";
  const userEmail = session?.user?.email || "arun@trueacre.in";
  const userImage = session?.user?.image;

  return (
    <RBACWrapper allowedRoles={["SUPER_ADMIN", "VERIFIER", "AGENT", "SELLER", "BUYER", "CORPORATE_INVESTOR"]}>
      <div className="max-w-3xl">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Account Settings</h2>
            <p className="text-sm text-slate-500 mt-1">Manage your personal details, security, and notification preferences.</p>
          </div>
          <Link href="/user/kyc">
            <Button variant="outline" className="gap-2 text-sm">
              <ShieldCheck className="h-4 w-4" /> KYC Verification
            </Button>
          </Link>
        </div>

        {/* Avatar & Identity */}
        <Card className="mb-6 overflow-hidden">
          <div className="h-20 bg-gradient-to-r from-primary/10 via-blue-50 to-green-50" />
          <CardContent className="px-6 pb-6 -mt-10">
            <div className="flex items-end gap-5">
              <div className="relative">
                {userImage ? (
                  <img src={userImage} alt={userName} className="w-20 h-20 rounded-full border-4 border-white shadow-md object-cover" />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-primary/10 border-4 border-white shadow-md flex items-center justify-center text-primary">
                    <User className="h-8 w-8" />
                  </div>
                )}
                <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-white border shadow-sm flex items-center justify-center hover:bg-slate-50">
                  <Camera className="h-3.5 w-3.5 text-slate-600" />
                </button>
              </div>
              <div className="flex-1 pb-1">
                <h3 className="font-bold text-lg text-slate-900">{userName}</h3>
                <p className="text-sm text-slate-500">{userEmail}</p>
              </div>
              <div className="flex gap-2 pb-1">
                <Badge className="bg-primary/10 text-primary hover:bg-primary/10 shadow-none text-xs">Buyer</Badge>
                <Badge variant="outline" className="text-amber-600 border-amber-200 bg-amber-50 text-xs gap-1"><AlertCircle className="h-3 w-3" /> KYC Pending</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Form */}
        <Card className="mb-6">
          <CardHeader className="border-b bg-slate-50/50 pb-4">
            <CardTitle className="text-base flex items-center gap-2"><User className="h-4 w-4 text-primary" /> Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <form className="space-y-5">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2"><label className="text-sm font-semibold text-slate-700 flex items-center gap-1.5"><User className="h-3.5 w-3.5" /> Full Name</label><Input defaultValue={userName} className="bg-slate-50" /></div>
                <div className="space-y-2"><label className="text-sm font-semibold text-slate-700 flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" /> Email Address</label><Input defaultValue={userEmail} type="email" className="bg-slate-50" /></div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2"><label className="text-sm font-semibold text-slate-700 flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" /> Phone Number</label><Input defaultValue="+91 98765 43210" className="bg-slate-50" /></div>
                <div className="space-y-2"><label className="text-sm font-semibold text-slate-700 flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" /> WhatsApp</label><Input defaultValue="+91 98765 43210" className="bg-slate-50" /></div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2"><label className="text-sm font-semibold text-slate-700 flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> Base Location</label><Input defaultValue="Hyderabad, Telangana" className="bg-slate-50" /></div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 flex items-center gap-1.5"><Languages className="h-3.5 w-3.5" /> Language</label>
                  <select className="w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm h-10">
                    {languages.map(l => <option key={l.id} value={l.id}>{l.label}</option>)}
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Bio / Investment Focus</label>
                <textarea rows={3} defaultValue="Interested in high-yield agricultural investments in the Telangana and AP corridors. Focus on mango orchards and organic farms."
                  className="w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none" />
              </div>
              <div className="flex justify-end pt-2 border-t"><Button className="gap-2 font-semibold" onClick={() => track("profile_updated")}><Save className="h-4 w-4" /> Save Changes</Button></div>
            </form>
          </CardContent>
        </Card>

        {/* Notification Preferences */}
        <Card className="mb-6">
          <CardHeader className="border-b bg-slate-50/50 pb-4">
            <CardTitle className="text-base flex items-center gap-2"><Bell className="h-4 w-4 text-primary" /> Notification Preferences</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {[
                { label: "New listings matching your saved searches", defaultChecked: true, desc: "Get notified when new properties match your criteria" },
                { label: "Price drop alerts on saved properties", defaultChecked: true, desc: "Instant alerts when sellers reduce prices" },
                { label: "Agent messages and responses", defaultChecked: true, desc: "Messages from agents and property owners" },
                { label: "Weekly market insights newsletter", defaultChecked: false, desc: "Regional price trends and investment analysis" },
                { label: "Document verification updates", defaultChecked: true, desc: "Status changes for your KYC and property docs" },
              ].map((pref) => (
                <label key={pref.label} className="flex items-start justify-between gap-4 py-2.5 border-b border-slate-50 last:border-0">
                  <div><span className="text-sm font-medium text-slate-800">{pref.label}</span><p className="text-[11px] text-slate-400 mt-0.5">{pref.desc}</p></div>
                  <input type="checkbox" defaultChecked={pref.defaultChecked} className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary mt-0.5 shrink-0" />
                </label>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Security */}
        <Card className="mb-6">
          <CardHeader className="border-b bg-slate-50/50 pb-4">
            <CardTitle className="text-base flex items-center gap-2"><Lock className="h-4 w-4 text-primary" /> Security & Privacy</CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-slate-50">
              <div><p className="text-sm font-medium text-slate-800">Two-Factor Authentication</p><p className="text-[11px] text-slate-400 mt-0.5">Add an extra layer of security to your account</p></div>
              <Button variant="outline" size="sm" className="text-xs">Enable 2FA</Button>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-slate-50">
              <div><p className="text-sm font-medium text-slate-800">Connected Accounts</p><p className="text-[11px] text-slate-400 mt-0.5">Google OAuth connected</p></div>
              <Badge className="bg-green-50 text-green-700 shadow-none text-xs gap-1"><CheckCircle className="h-3 w-3" /> Connected</Badge>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-slate-50">
              <div><p className="text-sm font-medium text-slate-800">Profile Visibility</p><p className="text-[11px] text-slate-400 mt-0.5">Control who can see your public profile</p></div>
              <select className="rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs">
                <option>Public</option>
                <option>Agents Only</option>
                <option>Private</option>
              </select>
            </div>
            <div className="flex items-center justify-between py-3">
              <div><p className="text-sm font-medium text-red-600">Delete Account</p><p className="text-[11px] text-slate-400 mt-0.5">Permanently delete your account and all data</p></div>
              <Button variant="outline" size="sm" className="text-xs text-red-600 border-red-200 hover:bg-red-50 gap-1"><Trash2 className="h-3 w-3" /> Delete</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </RBACWrapper>
  );
}
