"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, ArrowRight, ArrowLeft, CheckCircle, ShieldCheck, 
  Users, TrendingUp, Tractor, Building2, Briefcase, User, 
  Upload, Globe, Phone, Languages, Loader2, AlertCircle
} from "lucide-react";
import { track } from "@/lib/analytics";
import Link from "next/link";
import { useRouter } from "next/navigation";

const STEPS = ["Identity & Role", "Profile Details", "KYC Verification"];

const roles = [
  { id: "BUYER", label: "Individual Buyer", desc: "Searching for farmland investments", icon: User, color: "border-blue-200 bg-blue-50 hover:border-blue-500" },
  { id: "SELLER", label: "Farmer / Seller", desc: "Want to list your agricultural land", icon: Tractor, color: "border-green-200 bg-green-50 hover:border-green-500" },
  { id: "AGENT", label: "Broker / Agent", desc: "Manage and sell land on behalf of others", icon: Building2, color: "border-amber-200 bg-amber-50 hover:border-amber-500" },
  { id: "CORPORATE_INVESTOR", label: "Corporate Investor", desc: "Institutional farmland portfolio management", icon: Briefcase, color: "border-purple-200 bg-purple-50 hover:border-purple-500" },
];

const languages = [
  { id: "ENGLISH", label: "English" },
  { id: "TELUGU", label: "తెలుగు (Telugu)" },
  { id: "HINDI", label: "हिन्दी (Hindi)" },
  { id: "KANNADA", label: "ಕನ್ನಡ (Kannada)" },
  { id: "MARATHI", label: "मರಾಠಿ (Marathi)" },
  { id: "TAMIL", label: "தமிழ் (Tamil)" },
];

export default function RegisterPage() {
  const [step, setStep] = useState(0);
  const [selectedRole, setSelectedRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    whatsapp: "", 
    language: "ENGLISH", 
    location: "", 
    bio: "",
  });

  const needsKYC = selectedRole === "SELLER" || selectedRole === "AGENT";

  const handleRegister = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          role: selectedRole,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to register");

      track("signup_complete", { role: selectedRole });
      
      // Auto-in after register or send to login
      router.push("/login?registered=true");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignUp = () => {
    track("signup_google_clicked", { selectedRole });
    signIn("google", { callbackUrl: "/dashboard" });
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-white font-sans">
      {/* Left Panel */}
      <div className="hidden md:flex md:w-[420px] bg-slate-900 p-10 text-white flex-col justify-between relative overflow-hidden shrink-0">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />

        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-2">
            <MapPin className="h-7 w-7 text-primary" />
            <span className="text-xl font-bold">TrueAcre</span>
          </Link>
        </div>

        <div className="relative z-10 space-y-6">
          <h2 className="text-3xl font-bold leading-tight">Join India&apos;s most <span className="text-primary">trusted</span> farmland community.</h2>
          <p className="text-slate-400">Set up your account in 3 simple steps.</p>

          {/* Step Indicator */}
          <div className="space-y-3 pt-4">
            {STEPS.map((s, i) => (
              <div key={s} className={`flex items-center gap-3 text-sm ${i <= step ? "text-white" : "text-slate-600"}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                  i < step ? "bg-green-500 text-white" : i === step ? "bg-primary text-white" : "bg-slate-700 text-slate-400"
                }`}>
                  {i < step ? <CheckCircle className="h-4 w-4" /> : i + 1}
                </div>
                <span className="font-medium">{s}</span>
                {i === 2 && !needsKYC && <span className="text-[10px] text-slate-500 ml-auto">(Optional)</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-3 pt-4">
          {[
            { icon: ShieldCheck, value: "10K+", label: "Verified Plots" },
            { icon: Users, value: "50K+", label: "Active Users" },
            { icon: TrendingUp, value: "₹800Cr", label: "Transacted" },
          ].map((s) => (
            <div key={s.label} className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
              <s.icon className="h-4 w-4 mx-auto mb-1 text-primary" />
              <p className="text-sm font-bold">{s.value}</p>
              <p className="text-[9px] text-slate-400">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-10 bg-slate-50">
        <div className="w-full max-w-lg">

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm flex items-center gap-3">
              <AlertCircle className="h-5 w-5" /> {error}
            </div>
          )}

          {/* ──── STEP 0: Identity & Role ──── */}
          {step === 0 && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-slate-900 mb-2 font-black uppercase tracking-tight">Create your account</h1>
                <p className="text-sm text-slate-500">Choose how you want to use TrueAcre.</p>
              </div>

              {/* Role Selection */}
              <div className="grid grid-cols-2 gap-3">
                {roles.map((role) => (
                  <button
                    key={role.id}
                    onClick={() => { setSelectedRole(role.id); track("role_selected", { role: role.id }); }}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      selectedRole === role.id ? "border-primary bg-primary/5 ring-2 ring-primary/20" : role.color
                    }`}
                  >
                    <role.icon className={`h-6 w-6 mb-2 ${selectedRole === role.id ? "text-primary" : "text-slate-600"}`} />
                    <p className="font-bold text-sm text-slate-900">{role.label}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-tight font-medium">{role.desc}</p>
                  </button>
                ))}
              </div>

              {/* Profile Basics */}
              <Card className="shadow-sm overflow-hidden border-none"><CardContent className="p-6 space-y-4 bg-white">
                <div className="space-y-1.5">
                  <label className="text-xs font-black uppercase text-slate-400">Full Name</label>
                  <Input placeholder="John Doe" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="h-12 border-slate-100" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-black uppercase text-slate-400">Email Address</label>
                  <Input placeholder="john@example.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="h-12 border-slate-100" />
                </div>
              </CardContent></Card>

              {/* Auth Buttons */}
              <div className="space-y-3 pt-2">
                <Button onClick={() => selectedRole && formData.email && setStep(1)} disabled={!selectedRole || !formData.email}
                  className="w-full py-6 font-black bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-40 uppercase tracking-widest text-[10px] justify-between h-14">
                  <span className="flex items-center gap-3">Next: Profile Details</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>

                <div className="flex items-center gap-4"><div className="flex-1 h-px bg-slate-200" /><span className="text-xs text-slate-400 uppercase font-bold tracking-widest">or</span><div className="flex-1 h-px bg-slate-200" /></div>

                <Button onClick={handleGoogleSignUp} disabled={!selectedRole}
                  className="w-full h-14 font-black border-2 border-slate-200 shadow-sm justify-between bg-white text-slate-800 hover:bg-slate-50 disabled:opacity-40 uppercase tracking-widest text-[10px]" variant="outline">
                  <span className="flex items-center gap-3 text-slate-600">
                    <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                    Continue with Google
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>

              <p className="text-center text-xs text-slate-500 pt-2 font-medium">
                Already have an account? <Link href="/login" className="text-primary font-black uppercase tracking-tight hover:underline">Sign In</Link>
              </p>
            </div>
          )}

          {/* ──── STEP 1: Profile Hydration ──── */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-black text-slate-900 mb-2 uppercase tracking-tight">Complete your profile</h1>
                <p className="text-sm text-slate-500">Help us personalize your experience on TrueAcre.</p>
              </div>

              <Card className="shadow-sm border-none"><CardContent className="p-6 space-y-6 bg-white">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" /> WhatsApp Number</label>
                  <Input placeholder="+91 98765 43210" value={formData.whatsapp} onChange={e => setFormData({...formData, whatsapp: e.target.value})} className="h-12 border-slate-100" />
                  <p className="text-[10px] text-slate-400 font-bold opacity-70">We&apos;ll send property alerts and agent messages via WhatsApp.</p>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-1.5"><Languages className="h-3.5 w-3.5" /> Preferred Language</label>
                  <div className="grid grid-cols-3 gap-2">
                    {languages.map((lang) => (
                      <button key={lang.id} onClick={() => setFormData({...formData, language: lang.id})}
                        className={`text-[10px] font-black uppercase py-2 px-3 rounded-lg border-2 transition-all ${
                          formData.language === lang.id ? "border-primary bg-primary/5 text-primary" : "border-slate-50 text-slate-400 hover:border-slate-300"
                        }`}>{lang.label}</button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> Base Location</label>
                  <Input placeholder="e.g. Hyderabad, Telangana" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="h-12 border-slate-100 font-bold" />
                </div>

                {(selectedRole === "AGENT" || selectedRole === "SELLER") && (
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400">Bio / Specialization</label>
                    <textarea rows={3} placeholder="Tell buyers about your experience and focus areas..." value={formData.bio} onChange={e => setFormData({...formData, bio: e.target.value})}
                      className="w-full rounded-xl border-2 border-slate-100 bg-white px-3 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none" />
                  </div>
                )}
              </CardContent></Card>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(0)} className="h-14 font-black uppercase text-[10px] tracking-widest border-2 shrink-0 px-8">Back</Button>
                <Button className="flex-1 h-14 py-6 font-black uppercase tracking-widest text-[10px] bg-slate-900" onClick={() => setStep(steps => steps + 1)}>
                   Next: KYC Verification <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* ──── STEP 2: KYC Upload ──── */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-black text-slate-900 mb-2 uppercase tracking-tight">
                  {needsKYC ? "Verify identity" : "Platform Trust"}
                </h1>
                <p className="text-sm text-slate-500">
                  {needsKYC ? "Upload a government ID to earn a &quot;Platform Verified&quot; badge and increase buyer trust." : "Your account setup is nearly complete. You can optionally verify your identity to earn trust badges."}
                </p>
              </div>

              <Card className="shadow-lg border-none"><CardContent className="p-8 space-y-6 bg-white overflow-hidden">
                {/* Document Type */}
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400">Document Type</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: "AADHAAR", label: "Aadhaar Card" },
                      { id: "PAN", label: "PAN Card" },
                      { id: "VOTER_ID", label: "Voter ID" },
                      { id: "PASSPORT", label: "Passport" },
                    ].map((doc) => (
                      <button key={doc.id} className="text-[10px] font-black uppercase py-3 px-3 rounded-xl border-2 border-slate-50 text-slate-400 hover:border-primary hover:text-primary transition-all">
                        {doc.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Upload Zone */}
                <div className="border-4 border-dashed border-slate-100 rounded-3xl p-10 text-center hover:border-primary/20 transition-all cursor-pointer bg-slate-50/50 group">
                  <div className="h-16 w-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm group-hover:scale-110 transition-transform">
                     <Upload className="h-8 w-8 text-primary" />
                  </div>
                  <p className="text-sm font-black text-slate-900 uppercase tracking-tight">Upload Identity Card</p>
                  <p className="text-[10px] text-slate-400 mt-1 font-bold">PDF, JPG, PNG up to 5MB.</p>
                </div>

                {needsKYC && (
                  <div className="bg-amber-50 border-1 border-amber-100 rounded-2xl p-5 flex items-start gap-3">
                    <ShieldCheck className="h-5 w-5 text-amber-600 shrink-0" />
                    <div>
                        <p className="text-[10px] font-black text-amber-900 uppercase tracking-tight mb-1">Mandatory Policy</p>
                        <p className="text-[11px] text-amber-700 font-medium leading-relaxed">Your listings won&apos;t be visible until KYC is approved by our Verifiers. Review typically takes 24 hours.</p>
                    </div>
                  </div>
                )}
              </CardContent></Card>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(1)} className="h-14 font-black uppercase text-[10px] tracking-widest border-2 shrink-0 px-8">Back</Button>
                <Button 
                    className="flex-1 h-14 py-6 font-black uppercase tracking-widest text-[10px] bg-green-600 hover:bg-green-700 shadow-xl shadow-green-600/20"
                    onClick={handleRegister}
                    disabled={loading}
                >
                  {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : (
                      <>
                        <CheckCircle className="h-4 w-4 mr-2" /> {needsKYC ? "Execute Onboarding" : "Complete Registration"}
                      </>
                  )}
                </Button>
              </div>

              {!needsKYC && (
                <button onClick={handleRegister} className="w-full text-center text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-primary transition-colors">
                  Skip verification for now →
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
