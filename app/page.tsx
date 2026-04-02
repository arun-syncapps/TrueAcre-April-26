import Navbar from "@/components/Navbar";
import PropertyCard from "@/components/PropertyCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { seedProperties, getFeaturedProperties, seedLocations } from "@/lib/seedData";
import { MapPin, ShieldCheck, TrendingUp, Users, Search, ArrowRight, Leaf, Scale, Globe, Star } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const featured = getFeaturedProperties().slice(0, 4);

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      {/* Hero */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600&auto=format&fit=crop" alt="" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/70" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-4 py-24 md:py-36">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-primary text-sm font-semibold uppercase tracking-widest mb-6"><ShieldCheck className="h-4 w-4" /> India's Most Trusted Farmland Marketplace</div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight mb-6">Find your perfect <span className="text-primary">farmland</span> investment.</h1>
            <p className="text-lg text-slate-300 leading-relaxed mb-8 max-w-xl">Every boundary polygon verified. Every title legally audited. Search 10,000+ agricultural plots across Telangana, AP, Maharashtra, and Karnataka.</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/search"><Button className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-base font-semibold gap-2 shadow-lg shadow-primary/25"><Search className="h-5 w-5" /> Explore Map</Button></Link>
              <Link href="/about"><Button variant="outline" className="border-white/20 text-white hover:bg-white/10 px-8 py-6 text-base font-semibold">Learn More</Button></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b bg-slate-50"><div className="max-w-6xl mx-auto px-4 py-6 flex flex-wrap justify-between items-center gap-6">
        {[
          { icon: ShieldCheck, text: "100% Title Verified", color: "text-green-600" },
          { icon: MapPin, text: "PostGIS Boundary Mapping", color: "text-primary" },
          { icon: Users, text: "50,000+ Active Investors", color: "text-amber-600" },
          { icon: TrendingUp, text: "18% Avg YoY Returns", color: "text-green-600" },
        ].map((item) => (
          <div key={item.text} className="flex items-center gap-2.5 text-sm"><item.icon className={`h-5 w-5 ${item.color}`} /><span className="font-semibold text-slate-700">{item.text}</span></div>
        ))}
      </div></section>

      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex justify-between items-end mb-8"><div><p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Featured Properties</p><h2 className="text-3xl font-bold text-slate-900">Handpicked investments for you</h2></div>
          <Link href="/search"><Button variant="outline" className="gap-2 font-medium">View All <ArrowRight className="h-4 w-4" /></Button></Link></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">{featured.map(p => <PropertyCard key={p.id} property={p} />)}</div>
      </section>

      <section className="bg-slate-50 py-20 px-4"><div className="max-w-6xl mx-auto"><div className="text-center mb-14"><p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">How TrueAcre Works</p><h2 className="text-3xl font-bold text-slate-900">Three steps to your ideal farmland</h2></div>
        <div className="grid md:grid-cols-3 gap-8">{[
          { step: "01", icon: Globe, title: "Search & Discover", desc: "Use our interactive satellite map to search by district, soil type, water source, or budget. Filter 10,000+ verified plots." },
          { step: "02", icon: ShieldCheck, title: "Verify & Compare", desc: "Every listing shows PostGIS boundary polygons, legal title status, soil reports, and water table depth. Compare with our ROI calculator." },
          { step: "03", icon: Scale, title: "Connect & Transact", desc: "Contact verified agents directly. Schedule site visits, review legal documents, and close deals with confidence." },
        ].map((item) => (<Card key={item.step} className="border-0 shadow-sm hover:shadow-lg transition-shadow bg-white"><CardContent className="p-8"><div className="flex items-center gap-3 mb-5"><span className="text-3xl font-bold text-primary/20">{item.step}</span><item.icon className="h-6 w-6 text-primary" /></div><h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3><p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p></CardContent></Card>))}</div>
      </div></section>

      <section className="max-w-6xl mx-auto px-4 py-16"><div className="text-center mb-10"><p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Explore by Region</p><h2 className="text-3xl font-bold text-slate-900">Popular investment destinations</h2></div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{seedLocations.slice(0, 4).map((loc) => (
          <Link key={loc.id} href={`/location/${loc.slug}`}><Card className="hover:shadow-md hover:border-primary/30 transition-all cursor-pointer group"><CardContent className="p-5"><h3 className="font-bold text-slate-900 group-hover:text-primary transition-colors">{loc.name}</h3><p className="text-xs text-slate-500 mt-1">{loc.totalListings} listings • Avg ₹{loc.avgPricePerAcre}L/acre</p></CardContent></Card></Link>
        ))}</div>
      </section>

      <section className="bg-slate-900 text-white py-20 px-4"><div className="max-w-6xl mx-auto"><div className="text-center mb-12"><p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Trusted by Thousands</p><h2 className="text-3xl font-bold">What our investors say</h2></div>
        <div className="grid md:grid-cols-3 gap-6">{[
          { name: "Rajesh Patel", role: "Investor, Hyderabad", text: "TrueAcre's polygon verification gave me confidence no other platform could. Bought 12 acres in Vikarabad — already seeing 20% appreciation." },
          { name: "Sneha Reddy", role: "First-time Buyer", text: "As a first-time buyer, the ROI calculator and soil data helped me understand exactly what I was investing in." },
          { name: "AgriInvest Partners", role: "Fund Manager", text: "We've sourced over ₹50 Cr in deals through TrueAcre. The agent verification and legal audit trails are institutional grade." },
        ].map((t) => (<Card key={t.name} className="bg-white/5 border-white/10"><CardContent className="p-6"><div className="flex gap-1 mb-4">{[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />)}</div><p className="text-slate-300 text-sm leading-relaxed mb-4">"{t.text}"</p><div><p className="font-semibold text-white text-sm">{t.name}</p><p className="text-xs text-slate-400">{t.role}</p></div></CardContent></Card>))}</div>
      </div></section>

      <section className="bg-primary text-white py-16 px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to invest in India's farmlands?</h2>
        <p className="text-white/80 max-w-lg mx-auto mb-8">Join 50,000+ verified investors. Every boundary mapped. Every title checked.</p>
        <div className="flex justify-center gap-3"><Link href="/search"><Button className="bg-white text-primary hover:bg-slate-100 font-semibold px-8 py-6 text-base gap-2">Browse Properties <ArrowRight className="h-4 w-4" /></Button></Link><Link href="/register"><Button variant="outline" className="border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-6 text-base">Sign Up Free</Button></Link></div>
      </section>

      <footer className="bg-slate-900 text-slate-400 py-12 px-4"><div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-sm">
        <div><p className="text-white font-bold text-lg mb-3 flex items-center gap-2"><MapPin className="h-5 w-5 text-primary" /> TrueAcre</p><p className="leading-relaxed">India's most trusted farmland marketplace.</p></div>
        <div><p className="text-white font-semibold mb-3">Explore</p><ul className="space-y-2"><li><Link href="/search" className="hover:text-white">Search Map</Link></li><li><Link href="/location/vikarabad" className="hover:text-white">Vikarabad</Link></li><li><Link href="/location/nashik" className="hover:text-white">Nashik</Link></li><li><Link href="/about" className="hover:text-white">About Us</Link></li></ul></div>
        <div><p className="text-white font-semibold mb-3">For Sellers</p><ul className="space-y-2"><li><Link href="/post-property" className="hover:text-white">List Your Land</Link></li><li><Link href="/register" className="hover:text-white">Create Account</Link></li><li><Link href="/register?role=AGENT" className="hover:text-white">Agent Partnership</Link></li></ul></div>
        <div><p className="text-white font-semibold mb-3">Legal</p><ul className="space-y-2"><li><Link href="/about" className="hover:text-white">Terms of Service</Link></li><li><Link href="/about" className="hover:text-white">Privacy Policy</Link></li><li><Link href="/contact" className="hover:text-white">Contact Us</Link></li></ul></div>
      </div><div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-slate-800 text-center text-xs text-slate-500">© 2026 TrueAcre Technologies Pvt. Ltd. All rights reserved.</div></footer>
    </div>
  );
}
