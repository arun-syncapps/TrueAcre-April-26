import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck, MapPin, Users, BarChart3, Eye, Leaf, Scale, Phone, Mail, ArrowRight, CheckCircle, Globe, Database, TrendingUp, Award, Linkedin, Twitter, Sprout, Layers } from "lucide-react";
import Link from "next/link";
import { seedLocations } from "@/lib/seedData";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      {/* Hero */}
      <section className="relative bg-slate-900 text-white py-24 md:py-32 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-4">About TrueAcre</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight leading-tight">
            Transforming farmland<br />real estate with <span className="text-primary">transparency</span>.
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            We combine advanced GIS mapping, rigorous title verification, and deep agricultural data to help Indians make the most informed farmland investment decisions.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-5xl mx-auto px-4 -mt-10 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: MapPin, label: "Verified Plots", value: "10,000+", color: "text-green-600" },
            { icon: Users, label: "Active Investors", value: "50,000+", color: "text-blue-600" },
            { icon: BarChart3, label: "Value Transacted", value: "₹800Cr+", color: "text-amber-600" },
            { icon: Eye, label: "Monthly Searches", value: "2M+", color: "text-primary" },
          ].map((stat) => (
            <Card key={stat.label} className="text-center shadow-lg border-0">
              <CardContent className="p-6">
                <stat.icon className={`h-6 w-6 ${stat.color} mx-auto mb-2`} />
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-5xl mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Our Mission</p>
            <h2 className="text-3xl font-bold text-slate-900 mb-6 leading-tight">Making every acre of India transparent and accessible.</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              India&apos;s farmland market has historically been opaque—with unclear titles, unverified boundaries, and limited data. TrueAcre is changing that by bringing institutional-grade due diligence to every plot.
            </p>
            <ul className="space-y-3">
              {[
                "PostGIS-verified boundary polygons for every listing",
                "Multi-layer title verification with legal audit trails",
                "Real-time soil composition and water table data",
                "Transparent agent ratings and trust scores",
                "ROI calculator with APMC market rate integration",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8 border border-slate-100">
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: ShieldCheck, label: "Title Verification", desc: "Legal audit on every plot" },
                { icon: Leaf, label: "Soil Analytics", desc: "Composition & yield data" },
                { icon: Scale, label: "Fair Pricing", desc: "Market-rate comparisons" },
                { icon: MapPin, label: "GIS Mapping", desc: "Satellite boundary overlays" },
              ].map((f) => (
                <div key={f.label} className="bg-white rounded-lg p-4 shadow-sm border border-slate-100">
                  <f.icon className="h-5 w-5 text-primary mb-2" />
                  <p className="font-semibold text-sm text-slate-900">{f.label}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="bg-slate-50 py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Our Technology</p>
            <h2 className="text-3xl font-bold text-slate-900">Built for precision and scale</h2>
            <p className="text-slate-500 mt-3 max-w-lg mx-auto">We use cutting-edge geospatial and data technologies to deliver the most accurate agricultural land intelligence platform in India.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Globe, title: "PostGIS Spatial Engine", desc: "Every property boundary is stored as a verified polygon in our PostgreSQL + PostGIS database. Queries like ST_Contains and ST_Intersects enable precise geographic search, overlap detection, and area calculations.", tag: "GEOSPATIAL" },
              { icon: Database, title: "14-Model Relational Schema", desc: "Our Prisma ORM schema connects Users, Properties, Locations, Leads, Reviews, and Analytics through carefully designed foreign keys — enabling complex queries like 'show all verified properties in Vikarabad with canal water'.", tag: "DATA" },
              { icon: Layers, title: "Multi-layer Verification", desc: "Each listing goes through automated boundary validation, manual title review by legal experts, soil report cross-referencing, and revenue department record matching. Only verified plots earn the TrueAcre badge.", tag: "TRUST" },
            ].map((tech) => (
              <Card key={tech.title} className="border-0 shadow-sm hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="flex items-center gap-2 mb-5">
                    <tech.icon className="h-6 w-6 text-primary" />
                    <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded uppercase tracking-wider">{tech.tag}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{tech.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{tech.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Regional Coverage */}
      <section className="max-w-5xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Regional Coverage</p>
          <h2 className="text-3xl font-bold text-slate-900">Serving key agricultural districts</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {seedLocations.map((loc) => (
            <Link key={loc.id} href={`/location/${loc.slug}`}>
              <Card className="hover:shadow-md hover:border-primary/30 transition-all cursor-pointer group h-full">
                <CardContent className="p-5">
                  <h3 className="font-bold text-slate-900 group-hover:text-primary transition-colors">{loc.name}</h3>
                  <p className="text-xs text-slate-500 mt-1">{loc.state}</p>
                  <div className="flex flex-wrap gap-1 mt-3">
                    <span className="text-[10px] bg-green-50 text-green-700 px-1.5 py-0.5 rounded font-medium">{loc.totalListings} listings</span>
                    <span className="text-[10px] bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded font-medium">₹{loc.avgPricePerAcre}L/ac</span>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {loc.topCrops.slice(0, 2).map(crop => (
                      <span key={crop} className="text-[10px] bg-slate-50 text-slate-600 px-1.5 py-0.5 rounded flex items-center gap-0.5"><Sprout className="h-2.5 w-2.5" />{crop}</span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Leadership Team */}
      <section className="bg-slate-50 py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Leadership</p>
            <h2 className="text-3xl font-bold text-slate-900">The team behind TrueAcre</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Arun Varma", role: "Founder & CEO", bio: "10+ years in PropTech and agricultural investments. Previously at CBRE India and led land acquisition for Fortune 500 agri-corp.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256" },
              { name: "Preethi Nair", role: "CTO", bio: "Former senior engineer at Google Maps Platform. Expert in PostGIS, geospatial systems, and building high-performance property search engines.", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=256" },
              { name: "Dr. Ramesh Kumar", role: "Head of Agronomy", bio: "PhD in Agricultural Science from IARI. 15 years with ICAR soil classification programs. Leads our soil analytics and crop yield prediction models.", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=256" },
            ].map((person) => (
              <Card key={person.name} className="border-0 shadow-sm overflow-hidden">
                <CardContent className="p-0">
                  <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${person.image})` }} />
                  <div className="p-6">
                    <h3 className="font-bold text-lg text-slate-900">{person.name}</h3>
                    <p className="text-primary font-semibold text-sm mb-3">{person.role}</p>
                    <p className="text-slate-500 text-sm leading-relaxed">{person.bio}</p>
                    <div className="flex gap-2 mt-4">
                      <Link href="#" className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-primary/10 transition-colors"><Linkedin className="h-3.5 w-3.5 text-slate-500" /></Link>
                      <Link href="#" className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-primary/10 transition-colors"><Twitter className="h-3.5 w-3.5 text-slate-500" /></Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="max-w-5xl mx-auto px-4 py-20">
        <div className="text-center mb-14">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Recognition</p>
          <h2 className="text-3xl font-bold text-slate-900">Awards & partnerships</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { title: "NASSCOM Top 50", subtitle: "AgriTech Startups 2025", icon: Award },
            { title: "Google for Startups", subtitle: "Accelerator Cohort", icon: Globe },
            { title: "RERA Compliance", subtitle: "All Listed States", icon: ShieldCheck },
            { title: "₹800Cr+ GMV", subtitle: "Since Launch", icon: TrendingUp },
          ].map((item) => (
            <Card key={item.title} className="text-center hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <item.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                <p className="font-bold text-sm text-slate-900">{item.title}</p>
                <p className="text-xs text-slate-500 mt-1">{item.subtitle}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-white py-16 px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to find your perfect farmland?</h2>
        <p className="text-white/80 max-w-lg mx-auto mb-8">Join thousands of verified investors already using TrueAcre to make smarter land investments.</p>
        <div className="flex justify-center gap-3 flex-wrap">
          <Link href="/search"><Button className="bg-white text-primary hover:bg-slate-100 font-semibold px-8 py-6 text-base gap-2">Explore Map <ArrowRight className="h-4 w-4" /></Button></Link>
          <Link href="/register"><Button variant="outline" className="border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-6 text-base">Join Free</Button></Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-4">
        <div className="max-w-5xl mx-auto grid md:grid-cols-4 gap-8 text-sm">
          <div>
            <p className="text-white font-bold text-lg mb-3 flex items-center gap-2"><MapPin className="h-5 w-5 text-primary" /> TrueAcre</p>
            <p className="leading-relaxed">India&apos;s most trusted farmland marketplace with GIS verification.</p>
          </div>
          <div>
            <p className="text-white font-semibold mb-3">Explore</p>
            <ul className="space-y-2"><li><Link href="/search" className="hover:text-white">Search Map</Link></li><li><Link href="/location/vikarabad" className="hover:text-white">Vikarabad</Link></li><li><Link href="/location/nashik" className="hover:text-white">Nashik</Link></li><li><Link href="/about" className="hover:text-white">About Us</Link></li></ul>
          </div>
          <div>
            <p className="text-white font-semibold mb-3">For Sellers</p>
            <ul className="space-y-2"><li><Link href="/post-property" className="hover:text-white">List Your Land</Link></li><li><Link href="/register" className="hover:text-white">Create Account</Link></li><li><Link href="/register?role=AGENT" className="hover:text-white">Agent Partnership</Link></li></ul>
          </div>
          <div>
            <p className="text-white font-semibold mb-3">Contact</p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" /> +91 98765 43210</li>
              <li className="flex items-center gap-2"><Mail className="h-3.5 w-3.5" /> hello@trueacre.in</li>
            </ul>
          </div>
        </div>
        <div className="max-w-5xl mx-auto mt-8 pt-6 border-t border-slate-800 text-center text-xs text-slate-500">
          © 2026 TrueAcre Technologies Pvt. Ltd. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
