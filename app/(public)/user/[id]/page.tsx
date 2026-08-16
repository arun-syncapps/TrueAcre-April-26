import { notFound } from "next/navigation";
import { 
  User, ShieldCheck, MapPin, Search, Star, 
  Globe, MessageCircle, BarChart3, TrendingUp, CheckCircle, 
  ArrowLeft, Users, Mail, Phone, Calendar, 
  Briefcase, Award, ArrowUpRight, ShieldAlert, ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import PropertyCard from "@/components/PropertyCard";
import ReviewsSection from "@/components/ReviewsSection";
import Link from "next/link";
import prisma from "@/lib/prisma";
import { seedUsers, seedProperties, seedLocations } from "@/lib/seedData";

async function getUser(id: string) {
  try {
    const user = await prisma.user.findUnique({
      where: { id },
      include: {
        properties: {
          where: { listingStatus: "ACTIVE" },
          take: 6,
          include: { location: true }
        }
      }
    });
    if (user) return user;
  } catch (error) {
    console.warn("Database connection failed. Serving fallback user.");
  }

  const sU = seedUsers.find(u => u.id === id);
  if (sU) {
    return {
      ...sU,
      properties: seedProperties
        .filter(p => p.ownerId === sU.id)
        .slice(0, 6)
        .map(p => ({
          ...p,
          location: seedLocations.find(l => l.id === p.locationId)
        }))
    } as any;
  }
  return null;
}

export default async function UserProfilePage({ params }: { params: { id: string } }) {
  const account = await getUser(params.id);
  if (!account) notFound();

  const isVerified = account.role === "AGENT" || account.role === "CORPORATE_INVESTOR" || account.emailVerified;

  return (
    <div className="min-h-screen bg-white font-sans pb-24">
      <Navbar />
      
      {/* Profile Header - Compact Pro LinkedIn Style */}
      <div className="bg-slate-900 h-[380px] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
        <div className="absolute top-0 right-0 p-20 opacity-5 rotate-12"><ShieldCheck className="h-96 w-96 text-white" /></div>
        
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 h-full flex flex-col justify-end pb-8">
            <Link href="/search" className="inline-flex items-center gap-2 text-slate-400 font-bold text-[9px] uppercase tracking-[0.3em] mb-12 hover:text-primary transition-all">
               <ArrowLeft className="h-3.5 w-3.5" /> Market Discover
            </Link>
            
            <div className="flex flex-col md:flex-row gap-8 items-end translate-y-16">
               <div className="h-40 w-40 md:h-48 md:w-48 rounded-[2rem] bg-white border-[6px] border-white overflow-hidden relative shadow-2xl flex items-center justify-center text-slate-100 group transition-transform hover:scale-105 active:scale-95">
                  {account.image ? (
                     <img src={account.image} alt={account.name || "User"} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                  ) : (
                     <User className="h-20 w-20 text-slate-200" />
                  )}
               </div>
               <div className="flex-1 pb-6">
                  <div className="flex flex-wrap items-center gap-3 mb-6">
                     <Badge className="bg-primary/20 backdrop-blur-md text-primary border-primary/30 py-1.5 px-4 font-bold uppercase text-[9px] tracking-widest rounded-xl shadow-lg border-0.5">{account.role?.replace("_", " ")}</Badge>
                     {isVerified && (
                        <Badge className="bg-emerald-500 text-white border-none py-1.5 px-4 font-bold uppercase text-[9px] tracking-widest rounded-xl shadow-xl shadow-emerald-500/20">
                           <CheckCircle className="h-3 w-3 mr-2 inline" /> Verified Node
                        </Badge>
                     )}
                     <div className="flex items-center gap-1.5 text-amber-500 bg-white/5 backdrop-blur-md px-3 py-1.5 rounded-xl border-[0.5px] border-white/10 ml-2">
                        {[1,2,3,4,5].map(i => <Star key={i} className="h-3 w-3 fill-amber-500" />)}
                        <span className="text-[8px] font-bold ml-2 text-white/50 uppercase tracking-[0.2em] leading-none">Seniority Node</span>
                     </div>
                  </div>
                  <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter capitalize leading-none bg-white p-5 inline-block rounded-2xl shadow-2xl border-[0.5px] border-slate-100 italic">{account.name}</h1>
               </div>
            </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-12 gap-10 mt-32">
        <div className="lg:col-span-8 space-y-12">
          
          <div className="grid md:grid-cols-2 gap-6">
             <Card className="border-[0.5px] border-slate-200/60 shadow-sm rounded-[2.5rem] overflow-hidden bg-slate-50/30 group">
                <CardContent className="p-10 space-y-8">
                   <div className="flex justify-between items-start">
                     <div className="h-10 w-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-primary group-hover:border-primary group-hover:scale-110 transition-all"><BarChart3 className="h-5 w-5 opacity-40 group-hover:opacity-100" /></div>
                     <Badge variant="outline" className="text-[8px] font-bold border-slate-200 text-slate-400 rounded-md tracking-widest opacity-60">Nodal Analytics</Badge>
                   </div>
                   <div className="space-y-6">
                      {[
                         { label: "Portfolio Yield", value: "₹45 Cr+", color: "text-primary" },
                         { label: "Asset Flow Count", value: "12 Listings" },
                         { label: "Market Tenure", value: "3 Years Hub" },
                         { label: "Trust Vector", value: "9.2/10" },
                      ].map((stat, i) => (
                         <div key={i} className="flex justify-between items-center py-0.5 border-b border-transparent hover:border-slate-100 transition-colors">
                            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400 opacity-60 leading-none">{stat.label}</span>
                            <span className={`text-sm font-black italic tracking-tighter uppercase leading-none ${stat.color || 'text-slate-900'}`}>{stat.value}</span>
                         </div>
                      ))}
                   </div>
                </CardContent>
             </Card>

             <Card className="bg-slate-950 text-white border-none shadow-2xl rounded-[2.5rem] flex flex-col justify-between overflow-hidden relative group">
                <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-primary/10 to-transparent opacity-40 pr-10" />
                <CardContent className="p-10 relative z-10 h-full flex flex-col justify-between space-y-12">
                   <div className="space-y-8">
                      <div className="flex items-center gap-3">
                         <div className="h-10 w-10 bg-white/5 rounded-xl flex items-center justify-center border border-white/5"><Briefcase className="h-5 w-5 text-primary opacity-60" /></div>
                         <h3 className="text-xl font-black italic uppercase tracking-tighter text-white leading-none">Secure Contact</h3>
                      </div>
                      <div className="space-y-4">
                         <div className="flex gap-4 items-center group/item cursor-pointer">
                            <div className="h-10 w-10 bg-white/5 rounded-xl flex items-center justify-center border border-white/5 group-hover/item:border-primary transition-all"><Mail className="h-4.5 w-4.5 text-white/40 group-hover/item:text-primary transition-colors" /></div>
                            <p className="text-xs font-bold tracking-tight opacity-50 group-hover/item:opacity-100 italic transition-opacity">{account.email}</p>
                         </div>
                         <div className="flex gap-4 items-center group/item cursor-pointer">
                            <div className="h-10 w-10 bg-white/5 rounded-xl flex items-center justify-center border border-white/5 group-hover/item:border-primary transition-all"><Phone className="h-4.5 w-4.5 text-white/40 group-hover/item:text-primary transition-colors" /></div>
                            <p className="text-xs font-bold tracking-tight opacity-50 group-hover/item:opacity-100 italic transition-opacity">+91 0000 123 456</p>
                         </div>
                      </div>
                   </div>
                   <Button className="h-12 bg-white text-slate-950 hover:bg-white/90 border-none rounded-xl font-bold uppercase text-[10px] tracking-widest shadow-2xl transition-all active:scale-95 flex gap-2">Initialize Secure Link <ChevronRight className="h-3.5 w-3.5" /></Button>
                </CardContent>
             </Card>
          </div>

          <div className="bg-white p-10 rounded-[2.5rem] border-[0.5px] border-slate-200/60 shadow-sm space-y-6">
             <h3 className="text-sm font-black text-slate-900 border-b border-slate-50 pb-4 flex items-center gap-3 tracking-widest italic uppercase"><Award className="h-5 w-5 text-primary opacity-30" /> Analyst Commentary</h3>
             <p className="text-sm text-slate-500 font-medium leading-[1.8] italic opacity-80 indent-10 max-w-2xl">{account.bio || "Active member of the regional agricultural investment network with a high-fidelity focus on prime consolidated clusters across Telangana Districts. Specializes in link-document verification and GIS perimeter audits for institutional capital flux."}</p>
          </div>

          <section className="space-y-10">
             <div className="flex items-center justify-between border-b border-slate-50 pb-6">
                <h2 className="text-[11px] font-black text-slate-900 tracking-[0.4em] uppercase flex items-center gap-3 italic">Active Asset Node Feed</h2>
                <Badge variant="outline" className="text-slate-400 font-bold uppercase text-[9px] tracking-widest border-slate-100 px-3 py-1 rounded-md opacity-40">{account.properties?.length || 0} ASSETS</Badge>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {account.properties?.map((p: any) => (
                   <PropertyCard key={p.id} property={p} />
                 ))}
             </div>
          </section>

          <ReviewsSection targetType="USER" targetId={account.id} />
        </div>

        <div className="lg:col-span-4 space-y-8">
           <div className="bg-white rounded-[2.5rem] p-10 border-[0.5px] border-slate-200 shadow-xl space-y-12 sticky top-24">
              <h3 className="font-bold text-slate-900 uppercase text-[10px] border-b border-slate-50 pb-4 tracking-[0.4em] italic opacity-40">Verification Protocol</h3>
              
              <div className="space-y-10">
                 {[
                    { title: "Nodal Status", value: "Tier 1 Elite", desc: "Highest node of identity and fiscal document audit completion." },
                    { title: "Network Confidence", value: "9.2/10", desc: "Based on survey response and title verification velocity." },
                    { title: "Asset Mobility", value: "Verified Active", desc: "Consistent closure within 120-day liquidation cycles." },
                 ].map((node, i) => (
                    <div key={i} className="group cursor-default">
                       <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-primary mb-2 opacity-50 group-hover:opacity-100 transition-opacity italic">{node.title}</p>
                       <p className="text-lg font-black text-slate-900 tracking-tighter italic uppercase leading-none">{node.value}</p>
                       <p className="text-[9px] text-slate-400 font-medium leading-relaxed italic opacity-40 mt-2 line-clamp-2">{node.desc}</p>
                    </div>
                 ))}
              </div>

              <div className="pt-8 border-t border-slate-50">
                 <div className="flex items-center gap-4 bg-slate-50 p-6 rounded-[1.5rem] border-[0.5px] border-slate-100 group hover:border-primary/20 transition-colors">
                    <ShieldCheck className="h-8 w-8 text-emerald-500 opacity-20 group-hover:opacity-100 transition-opacity shrink-0" />
                    <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400 leading-relaxed italic opacity-80">Nodal Verification Linked to Registry protocol HUB</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
