import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Get in Touch</p>
          <h1 className="text-4xl font-bold text-slate-900 mb-4">We&apos;d love to hear from you</h1>
          <p className="text-slate-500 max-w-xl mx-auto">Whether you&apos;re a buyer, seller, or agent — our team is here to help you navigate India&apos;s farmland market.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: Phone, title: "Call Us", info: "+91 98765 43210", sub: "Mon-Sat, 9AM - 7PM IST" },
            { icon: Mail, title: "Email Us", info: "hello@trueacre.in", sub: "Response within 24 hours" },
            { icon: MapPin, title: "Visit Us", info: "Hyderabad, Telangana", sub: "HITEC City, 500081" },
          ].map((item) => (
            <Card key={item.title} className="text-center hover:shadow-md transition-shadow">
              <CardContent className="pt-8 pb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-1">{item.title}</h3>
                <p className="text-primary font-medium text-sm">{item.info}</p>
                <p className="text-xs text-slate-500 mt-1">{item.sub}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="max-w-2xl mx-auto shadow-lg">
          <CardHeader className="border-b bg-slate-50/50">
            <CardTitle className="text-xl flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-primary" /> Send us a message
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <form className="space-y-5">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Full Name</label>
                  <Input placeholder="Enter your name" className="bg-slate-50" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Phone Number</label>
                  <Input placeholder="+91 98765 43210" className="bg-slate-50" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Email</label>
                <Input type="email" placeholder="you@example.com" className="bg-slate-50" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Subject</label>
                <Input placeholder="How can we help?" className="bg-slate-50" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Message</label>
                <textarea rows={4} placeholder="Tell us more about your inquiry..." className="w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none" />
              </div>
              <Button className="w-full py-6 font-semibold text-base bg-primary">Send Message</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
