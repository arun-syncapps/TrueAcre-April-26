import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Globe, ShieldCheck, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white font-sans pb-20">
      <Navbar />
      
      {/* Search Header Style Context */}
      <div className="bg-slate-900 pt-32 pb-16 px-6 overflow-hidden relative">
         <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-[size:20px_20px]" />
         <div className="max-w-[1400px] mx-auto relative z-10 text-center space-y-4">
            <Badge className="bg-primary/20 backdrop-blur-md text-primary border-primary/20 py-1 px-4 font-bold uppercase text-[9px] tracking-[0.2em] rounded-full border-0.5">Regional Nodal Support</Badge>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter italic uppercase leading-none">Contact Our <span className="text-primary">Regional Experts</span></h1>
            <p className="text-xs md:text-sm text-slate-400 font-medium leading-relaxed max-w-xl mx-auto italic opacity-70">Connect with regional land experts for personalized inventory guidance and institutional-grade legal verification support.</p>
         </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-12 gap-12 mt-12">
        <div className="lg:col-span-12">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
             <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                   {[
                     { icon: Mail, label: "Official Support", value: "connect@trueacre.com", desc: "Legal & Title inquiries" },
                     { icon: Phone, label: "Field Desk", value: "+91 8000 123 456", desc: "Site & Inspections" },
                     { icon: MapPin, label: "HQ Node", value: "Jubilee Hills, Road No. 36", desc: "Main corporate office" },
                   ].map((item, i) => (
                     <div key={i} className="p-6 border-[0.5px] border-slate-200/60 rounded-2xl bg-slate-50/50 hover:bg-white transition-all group cursor-default">
                        <div className="h-10 w-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-primary mb-4 group-hover:border-primary transition-colors">
                           <item.icon className="h-5 w-5 opacity-40 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1 opacity-70 leading-none">{item.label}</p>
                        <p className="text-sm font-black text-slate-900 mb-1 italic truncate">{item.value}</p>
                        <p className="text-[9px] text-slate-400 font-medium italic leading-none opacity-60 mt-1.5">{item.desc}</p>
                     </div>
                   ))}
                </div>

                <div className="bg-slate-950 p-10 rounded-[2rem] text-white relative overflow-hidden group shadow-2xl">
                   <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-125 transition-transform duration-1000">
                      <ShieldCheck className="h-32 w-32" />
                   </div>
                   <div className="space-y-4 max-w-md relative z-10">
                      <h4 className="text-xl font-black italic tracking-tight uppercase leading-none">Priority Resolution Node</h4>
                      <p className="text-xs text-white/50 font-medium leading-relaxed italic opacity-80">Our average response time for verified sellers and institutional investors is within 120 minutes during cluster operation hours.</p>
                   </div>
                </div>
             </div>

             <div className="bg-white p-10 rounded-[2rem] border-[0.5px] border-slate-200 shadow-xl group">
                <h3 className="text-[11px] font-bold text-primary uppercase tracking-[0.4em] mb-4">Inquiry Protocol</h3>
                <h4 className="text-2xl font-black text-slate-900 mb-8 italic uppercase leading-none">Secure Message Interface</h4>
                <form className="space-y-5">
                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                         <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none ml-1">Identity Name</label>
                         <Input placeholder="Market Specialist" className="h-12 border-slate-100 bg-slate-50/50 rounded-xl font-bold text-[13px] italic placeholder:text-slate-300" />
                      </div>
                      <div className="space-y-1.5">
                         <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none ml-1">Contact Node</label>
                         <Input placeholder="+91 00000 00000" className="h-12 border-slate-100 bg-slate-50/50 rounded-xl font-bold text-[13px] italic placeholder:text-slate-300" />
                      </div>
                   </div>
                   <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none ml-1">Inquiry Subject</label>
                      <Input placeholder="Cluster Analysis Vikarabad" className="h-12 border-slate-100 bg-slate-50/50 rounded-xl font-bold text-[13px] italic placeholder:text-slate-300" />
                   </div>
                   <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none ml-1">Memorandum Detail</label>
                      <Textarea placeholder="Describe the regional asset profile..." className="min-h-[120px] border-slate-100 bg-slate-50/50 rounded-xl font-medium text-[13px] p-4 italic placeholder:text-slate-200" />
                   </div>
                   <Button className="w-full h-14 bg-slate-900 text-white font-black uppercase text-[10px] tracking-widest rounded-xl shadow-lg hover:bg-primary transition-all flex gap-3 group">
                      Initialize Protocol <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                   </Button>
                </form>
                <div className="mt-8 flex items-center justify-center gap-3 text-slate-300">
                   <div className="h-[0.5px] w-8 bg-slate-100" />
                   <p className="text-[9px] font-bold uppercase tracking-[0.3em] opacity-40">Secure Nodal Interface Active</p>
                   <div className="h-[0.5px] w-8 bg-slate-100" />
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
