"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { GoogleMap, useJsApiLoader, DrawingManagerF, PolygonF, Autocomplete } from "@react-google-maps/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, ArrowRight, ArrowLeft, CheckCircle, Upload, Ruler, 
  Droplet, Trees, Route, FileText, Image as ImageIcon, Video, 
  ShieldCheck, Tractor, AlertCircle, Info, Zap, Scale, Layers, 
  Eye, HelpCircle, HardHat, LandPlot, Calculator
} from "lucide-react";
import { track } from "@/lib/analytics";
import Navbar from "@/components/Navbar";
import RBACWrapper from "@/components/auth/RBACWrapper";
import { GOOGLE_MAP_LIBRARIES, GOOGLE_MAPS_CONFIG } from "@/lib/mapConfig";
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const STEPS = ["Discovery", "GIS Boundary", "Farm Intelligence", "Legal & Media"];

const GOOGLE_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
const IS_MAP_INVALID = !GOOGLE_API_KEY || GOOGLE_API_KEY.includes("YOUR_") || GOOGLE_API_KEY.length < 5;

const soilTypes = [
  { id: "RED", label: "Red Soil", desc: "High drainage, Mango/Chili" },
  { id: "BLACK_COTTON", label: "Black Cotton", desc: "Retains moisture, Cotton/Paddy" },
  { id: "ALLUVIAL", label: "Alluvial", desc: "Highly fertile, Sugarcane" },
  { id: "LATERITE", label: "Laterite", desc: "Acidic, Cashew/Coffee" },
  { id: "MURRUM", label: "Murrum", desc: "Rocky, Solar/Construction" },
];

const waterSources = [
  { id: "BOREWELL", label: "Borewell", detail: "Requires motor depth" },
  { id: "CANAL", label: "Canal/Govt", detail: "Seasonal supply" },
  { id: "RIVER", label: "River/Stream", detail: "Perennial flow" },
  { id: "DRIP_IRRIGATION", label: "Drip System", detail: "Water saving" },
];

export default function PostPropertyPage() {
  const [step, setStep] = useState(0);
  const [polygonCoords, setPolygonCoords] = useState<google.maps.LatLngLiteral[]>([]);
  const [mapCenter, setMapCenter] = useState({ lat: 17.385, lng: 78.486 });
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const [isApiError, setIsApiError] = useState(false);

  const [form, setForm] = useState({
    title: "", description: "", price: "", acreage: "",
    soilType: "", waterSource: "", waterYieldInches: "", borewellDepth: "",
    roadFrontageM: "", roadType: "TAR_ROAD", titleStatus: "CLEAR",
    elevation: "", zoning: "AGRICULTURAL",
    locationName: "", locationId: "",
    electricityAccess: "THREE_PHASE", 
    cropHistory: "", 
    fencingType: "BARBED_WIRE",
    nearbyLandmarks: "",
    legalScore: 65,
    manualLat: "17.385",
    manualLng: "78.486"
  });

  const { isLoaded, loadError } = useJsApiLoader(GOOGLE_MAPS_CONFIG);

  useEffect(() => {
    if (loadError) setIsApiError(true);
  }, [loadError]);

  const onPlaceChanged = () => {
    if (autocompleteRef.current) {
      const place = autocompleteRef.current.getPlace();
      if (place.geometry?.location) {
        const lat = place.geometry.location.lat();
        const lng = place.geometry.location.lng();
        setMapCenter({ lat, lng });
        setForm({ 
            ...form, 
            locationName: place.formatted_address || place.name || "",
            manualLat: lat.toString(),
            manualLng: lng.toString()
        });
        track("post_property_location_selected", { place: place.name });
      }
    }
  };

  const onPolygonComplete = useCallback((polygon: google.maps.Polygon) => {
    const path = polygon.getPath();
    const coords: google.maps.LatLngLiteral[] = [];
    for (let i = 0; i < path.getLength(); i++) {
      coords.push({ lat: path.getAt(i).lat(), lng: path.getAt(i).lng() });
    }
    setPolygonCoords(coords);
    polygon.setMap(null);
    track("post_property_polygon_drawn", { points: coords.length });
  }, []);

  const updateForm = (key: string, value: any) => setForm({ ...form, [key]: value });

  return (
    <RBACWrapper allowedRoles={["SELLER", "AGENT", "SUPER_ADMIN"]}>
      <TooltipProvider>
        <div className="min-h-screen bg-slate-50 font-sans pb-20">
          <Navbar />

          {/* Master Progress Stepper */}
          <div className="bg-white border-b sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-4 py-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-2xl font-black tracking-tighter text-slate-900 leading-none uppercase">Asset Onboarding</h1>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1 opacity-70">Registering unique agricultural terrain</p>
                </div>
                <div className="flex items-center gap-4">
                   <div className="text-right hidden md:block">
                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Onboarding Progress</p>
                     <p className="text-sm font-black text-primary">{Math.round(((step + 1) / STEPS.length) * 100)}% Complete</p>
                   </div>
                   <div className="h-12 w-12 rounded-xl bg-primary/5 flex items-center justify-center border border-primary/10">
                     <LandPlot className="h-6 w-6 text-primary" />
                   </div>
                </div>
              </div>
              <div className="flex gap-2">
                {STEPS.map((s, i) => (
                  <div key={s} className="flex-1">
                    <div className={`h-1.5 rounded-full transition-all duration-500 ${i <= step ? "bg-primary shadow-[0_0_10px_rgba(22,163,74,0.3)]" : "bg-slate-100"}`} />
                    <p className={`text-[10px] mt-2.5 font-black uppercase tracking-tighter transition-colors ${i <= step ? "text-slate-900" : "text-slate-300"}`}>{s}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="max-w-6xl mx-auto px-4 mt-8">

            {/* ──── STEP 0: Location Intelligence ──── */}
            {step === 0 && (
              <div className="grid lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-2 space-y-8">
                  <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-5">
                       <MapPin className="h-32 w-32" />
                    </div>
                    <div className="relative z-10">
                      <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Location Discovery</h2>
                      <p className="text-slate-500 mb-8 max-w-md font-medium">Auto-link your land to the regional market database for maximum visibility.</p>
                      
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                            Global Position Search <Tooltip><TooltipTrigger asChild><HelpCircle className="h-3 w-3 cursor-help"/></TooltipTrigger><TooltipContent>Search for village, mandal, or district names.</TooltipContent></Tooltip>
                          </label>
                          {isLoaded && !IS_MAP_INVALID && !isApiError ? (
                            <Autocomplete
                              onLoad={(ac) => (autocompleteRef.current = ac)}
                              onPlaceChanged={onPlaceChanged}
                              options={{ componentRestrictions: { country: "in" }, types: ["geocode"] }}
                            >
                              <div className="relative group">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300 group-focus-within:text-primary transition-colors" />
                                <Input placeholder="Enter village or mandal name..." className="pl-12 pr-4 h-14 text-lg border-2 border-slate-100 focus:border-primary/30 rounded-2xl bg-slate-50/50" />
                              </div>
                            </Autocomplete>
                          ) : (
                            <div className="space-y-4">
                                <div className="relative group">
                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300 group-focus-within:text-primary transition-colors" />
                                    <Input 
                                        placeholder="Enter village/mandal name manually..." 
                                        value={form.locationName}
                                        onChange={(e) => updateForm("locationName", e.target.value)}
                                        className="pl-12 pr-4 h-14 text-lg border-2 border-slate-100 focus:border-primary/30 rounded-2xl bg-slate-50/50" 
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black uppercase text-slate-400">Manual Latitude</label>
                                        <Input value={form.manualLat} onChange={e => updateForm("manualLat", e.target.value)} className="h-10 border-2 rounded-xl" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black uppercase text-slate-400">Manual Longitude</label>
                                        <Input value={form.manualLng} onChange={e => updateForm("manualLng", e.target.value)} className="h-10 border-2 rounded-xl" />
                                    </div>
                                </div>
                                <p className="text-[10px] text-amber-600 font-bold flex items-center gap-1">
                                    <AlertCircle className="h-3 w-3" /> Maps API unavailable. Standard text input activated.
                                </p>
                            </div>
                          )}
                        </div>

                        {form.locationName && (
                          <div className="bg-emerald-50/50 border-2 border-emerald-100 rounded-2xl p-6 flex items-start gap-4 animate-in fade-in slide-in-from-top-2 duration-500">
                            <div className="h-10 w-10 rounded-xl bg-emerald-500 flex items-center justify-center shrink-0 shadow-lg shadow-emerald-500/20">
                              <CheckCircle className="h-5 w-5 text-white" />
                            </div>
                            <div>
                              <p className="font-black text-slate-900 uppercase tracking-tight text-sm">Target Location Confirmed</p>
                              <p className="text-sm text-emerald-800 font-medium mt-0.5">{form.locationName}</p>
                            </div>
                          </div>
                        )}

                        <div className="space-y-2">
                          <label className="text-xs font-black uppercase tracking-widest text-slate-400">Marketing Title</label>
                          <Input 
                            placeholder='e.g. "Premium Red Soil Plot with Perennial Canal Water"' 
                            value={form.title} 
                            onChange={e => updateForm("title", e.target.value)} 
                            className="h-14 border-2 border-slate-100 focus:border-primary/30 rounded-2xl text-lg font-bold" 
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end pt-4">
                    <Button 
                      onClick={() => setStep(1)} 
                      disabled={!form.locationName || !form.title}
                      className="h-16 px-10 rounded-2xl font-black text-white bg-primary hover:bg-primary/90 shadow-xl shadow-primary/25 gap-3 uppercase tracking-widest text-xs"
                    >
                      Next: Coordinate Mapping <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden group">
                     <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-50" />
                     <CardTitle className="text-xs font-black uppercase tracking-[0.2em] text-primary mb-4 flex items-center gap-2">
                       <Zap className="h-4 w-4" /> Fast-Track Tips
                     </CardTitle>
                     <ul className="space-y-4 relative z-10">
                        {[
                          { title: "Use High-Yield Keywords", desc: "Terms like 'Red Soil' or 'Borewell' increase search hits by 40%." },
                          { title: "Precise Village Entry", desc: "Specific mandals help our ROI engine give better estimates." }
                        ].map((tip, i) => (
                          <li key={i} className="flex gap-3">
                             <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                             <div>
                               <p className="text-xs font-black uppercase tracking-tight">{tip.title}</p>
                               <p className="text-[10px] text-slate-400 font-medium mt-1 leading-relaxed">{tip.desc}</p>
                             </div>
                          </li>
                        ))}
                     </ul>
                  </div>
                  
                  <div className="h-[300px] rounded-3xl overflow-hidden border-4 border-white shadow-2xl relative">
                    {isLoaded && !IS_MAP_INVALID && !isApiError ? (
                        <GoogleMap mapContainerStyle={{ width: "100%", height: "100%" }} center={mapCenter} zoom={13} options={{ disableDefaultUI: true, mapTypeId: "hybrid" }} />
                    ) : (
                        <div className="absolute inset-0 bg-slate-100 flex flex-col items-center justify-center p-6 text-center">
                            <MapPin className="h-10 w-10 text-slate-300 mb-2" />
                            <p className="text-[10px] font-black text-slate-500 uppercase leading-tight">Visual Mapping Offline</p>
                            <p className="text-[9px] text-slate-400 mt-1">Lat: {form.manualLat}, Lng: {form.manualLng}</p>
                        </div>
                    )}
                    <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-3 rounded-xl border border-slate-200">
                        <p className="text-[10px] font-black text-slate-900 uppercase flex items-center gap-1.5 tracking-tighter truncate">
                          <MapPin className="h-3 w-3 text-primary" /> {form.locationName || "Detecting coordinates..."}
                        </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ──── STEP 1: GIS Mapping Strategy ──── */}
            {step === 1 && (
              <div className="space-y-8">
                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden">
                   <div className="flex justify-between items-start mb-8">
                     <div>
                       <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">GIS Polygon Mapping</h2>
                       <p className="text-slate-500 max-w-lg font-medium">Click on corner boundaries to generate your land's digital certificate. This polygon verifies your acreage automatically.</p>
                     </div>
                     <Badge variant="outline" className="h-8 rounded-lg bg-primary/5 text-primary border-primary/20 font-black px-4 uppercase text-[10px] tracking-widest">
                       PostGIS Enabled
                     </Badge>
                   </div>

                   <div className="grid lg:grid-cols-4 gap-8">
                    <div className="lg:col-span-3">
                      {isLoaded && !IS_MAP_INVALID && !isApiError ? (
                        <div className="h-[550px] rounded-3xl overflow-hidden border-4 border-white shadow-2xl relative group">
                          <GoogleMap mapContainerStyle={{ width: "100%", height: "100%" }} center={mapCenter} zoom={16}
                            options={{ disableDefaultUI: true, zoomControl: true, mapTypeControl: true, mapTypeId: "hybrid" }}>
                            <DrawingManagerF
                              onPolygonComplete={onPolygonComplete}
                              options={{
                                drawingMode: polygonCoords.length > 0 ? null : google.maps.drawing.OverlayType.POLYGON,
                                drawingControl: true,
                                drawingControlOptions: { position: google.maps.ControlPosition.TOP_CENTER, drawingModes: [google.maps.drawing.OverlayType.POLYGON] },
                                polygonOptions: { fillColor: "#16a34a", fillOpacity: 0.15, strokeColor: "#16a34a", strokeWeight: 3, editable: true },
                              }}
                            />
                            {polygonCoords.length > 0 && (
                              <PolygonF paths={polygonCoords} options={{ fillColor: "#16a34a", fillOpacity: 0.2, strokeColor: "#16a34a", strokeWeight: 3 }} />
                            )}
                          </GoogleMap>
                          <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-white p-4 rounded-2xl border border-white/10 max-w-[200px]">
                            <p className="text-[10px] font-black uppercase text-primary mb-1">Live Telemetry</p>
                            <p className="text-xs font-medium opacity-80 leading-relaxed">Zoom in to identify exact survey stone points for precise mapping.</p>
                          </div>
                        </div>
                      ) : (
                        <div className="h-[550px] bg-slate-100 rounded-3xl flex flex-col items-center justify-center border-4 border-dashed border-slate-200 relative group overflow-hidden">
                          {IS_MAP_INVALID || isApiError ? (
                            <iframe 
                              className="absolute inset-0 w-full h-full opacity-30 grayscale group-hover:opacity-40 transition-opacity"
                              style={{ border: 0 }}
                              src={`https://maps.google.com/maps?q=${form.manualLat},${form.manualLng}&t=k&z=17&output=embed`}
                            />
                          ) : null}
                          <div className="relative z-10 bg-white/95 backdrop-blur-lg p-10 rounded-3xl shadow-2xl border border-slate-200 flex flex-col items-center text-center max-w-md mx-6">
                            <div className="h-16 w-16 rounded-2xl bg-amber-500/10 flex items-center justify-center mb-6">
                              <AlertCircle className="h-10 w-10 text-amber-500" />
                            </div>
                            <h3 className="text-xl font-black text-slate-900 leading-tight">GIS Sandbox Mode</h3>
                            <p className="text-sm text-slate-600 mt-3 mb-8 font-medium">Direct interactive drawing requires a production GIS key. You can skip this for demo purposes or enter coordinates manually.</p>
                            <Button 
                              onClick={() => setPolygonCoords([{lat: 1, lng: 1}, {lat: 1, lng: 2}, {lat: 2, lng: 1}] as any)} 
                              className="bg-slate-900 hover:bg-slate-800 text-white font-black w-full h-14 rounded-2xl shadow-xl shadow-slate-900/20 uppercase tracking-widest text-[10px]"
                            >
                              Bypass Mapping (Demo)
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="space-y-6">
                      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2 font-black">
                          <Layers className="h-4 w-4 text-primary" /> Boundary Specs
                        </h3>
                        {polygonCoords.length > 0 ? (
                           <div className="space-y-4 animate-in fade-in zoom-in-95 duration-500">
                             <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                               <p className="text-xs font-black text-emerald-800 uppercase">Status: Captured</p>
                               <div className="flex items-center justify-between mt-2">
                                 <span className="text-3xl font-black text-emerald-600">{polygonCoords.length}</span>
                                 <span className="text-[10px] font-black text-emerald-500 uppercase">Survey Points</span>
                               </div>
                             </div>
                             <Button variant="ghost" className="w-full text-[10px] font-black text-red-500 hover:bg-red-50 hover:text-red-600 uppercase tracking-widest" onClick={() => setPolygonCoords([])}>
                               Reset Boundary
                             </Button>
                           </div>
                        ) : (
                          <div className="py-10 text-center opacity-40">
                             <Ruler className="h-10 w-10 mx-auto mb-3 text-slate-300" />
                             <p className="text-[10px] font-black uppercase text-slate-500 tracking-tighter">Waiting for Input</p>
                          </div>
                        )}
                      </div>

                      <div className="p-6 rounded-2xl bg-slate-900/5 border border-slate-100">
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Precision Checklist</h4>
                        <ul className="space-y-3">
                           {[
                             { icon: CheckCircle, text: "Satellite view zoom level 18+" },
                             { icon: CheckCircle, text: "Verify corner stone marks" },
                             { icon: CheckCircle, text: "Exclude common roads/canals" }
                           ].map((item, i) => (
                             <li key={i} className="flex items-center gap-3">
                               <item.icon className="h-3.5 w-3.5 text-emerald-600" />
                               <span className="text-[11px] font-bold text-slate-600 leading-tight">{item.text}</span>
                             </li>
                           ))}
                        </ul>
                      </div>
                    </div>
                   </div>

                   <div className="flex gap-4 mt-12 pt-8 border-t">
                    <Button variant="outline" onClick={() => setStep(0)} className="h-14 px-8 rounded-2xl font-black uppercase text-[10px] tracking-widest border-2">← Back</Button>
                    <Button 
                      onClick={() => setStep(2)} 
                      disabled={polygonCoords.length < 3}
                      className="flex-1 h-14 rounded-2xl font-black text-white bg-primary hover:bg-primary/90 shadow-xl shadow-primary/25 gap-3 uppercase tracking-widest text-[10px] disabled:opacity-30"
                    >
                      Lock Boundary & Analyze Intelligence →
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* ──── STEP 2: Agronomic Intelligence ──── */}
            {step === 2 && (
              <div className="grid lg:grid-cols-3 gap-8 pb-10">
                <div className="lg:col-span-2 space-y-10">
                  <div>
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Farm Intelligence Card</h2>
                    <p className="text-slate-500 font-medium font-medium">Provide deep agronomic markers. These attributes generate the ROI certificate for investors.</p>
                  </div>

                  {/* Core Value Fields */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                       <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center justify-between">
                         Total Acquisition Price (₹) <Tooltip><TooltipTrigger asChild><HelpCircle className="h-3 w-3 cursor-help"/></TooltipTrigger><TooltipContent>Total asking price for the entire property area.</TooltipContent></Tooltip>
                       </label>
                       <div className="relative">
                         <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-black text-slate-300">₹</span>
                         <Input placeholder="0.00" value={form.price} onChange={e => updateForm("price", e.target.value)} className="pl-10 h-16 text-2xl font-black border-2 border-slate-100 focus:border-primary/30 rounded-2xl" />
                       </div>
                    </div>
                    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                       <label className="text-xs font-black uppercase tracking-widest text-slate-400">Total Land Area (Acres)</label>
                       <div className="relative">
                         <Ruler className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-slate-300" />
                         <Input placeholder="0.0" value={form.acreage} onChange={e => updateForm("acreage", e.target.value)} className="pl-12 h-16 text-2xl font-black border-2 border-slate-100 focus:border-primary/30 rounded-2xl" />
                       </div>
                    </div>
                  </div>

                  {/* Soil & Water Tier */}
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-8">
                     <div>
                       <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 mb-6 flex items-center gap-2">
                         <Trees className="h-5 w-5 text-emerald-600" /> Earth & Agronomic Matrix
                       </h3>
                       <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                        {soilTypes.map((s) => (
                          <button key={s.id} onClick={() => updateForm("soilType", s.id)}
                            className={`p-5 rounded-2xl border-2 text-left transition-all ${form.soilType === s.id ? "border-primary bg-primary/5 shadow-inner" : "border-slate-50 hover:border-slate-200 bg-slate-50/50"}`}>
                            <p className="text-sm font-black text-slate-900 uppercase tracking-tight">{s.label}</p>
                            <p className="text-[10px] text-slate-500 font-bold leading-tight mt-1 opacity-70">{s.desc}</p>
                          </button>
                        ))}
                       </div>
                     </div>

                     <div className="pt-8 border-t space-y-6">
                       <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 flex items-center gap-2">
                         <Droplet className="h-5 w-5 text-blue-500" /> Irrigation & Utility Infrastructure
                       </h3>
                       <div className="grid md:grid-cols-4 gap-3">
                        {waterSources.map((w) => (
                          <button key={w.id} onClick={() => updateForm("waterSource", w.id)}
                            className={`px-4 py-4 rounded-2xl border-2 font-black text-[10px] uppercase tracking-widest transition-all ${form.waterSource === w.id ? "border-blue-500 bg-blue-50 text-blue-600" : "border-slate-50 text-slate-400 bg-slate-50/30"}`}>
                            {w.label}
                          </button>
                        ))}
                       </div>
                       
                       <div className="grid md:grid-cols-2 gap-6 pt-4">
                          <div className="space-y-2">
                             <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Electricity Access</label>
                             <div className="flex gap-2">
                                {["SINGLE_PHASE", "THREE_PHASE", "SOLAR", "NONE"].map(type => (
                                   <Button 
                                      key={type}
                                      variant={form.electricityAccess === type ? "default" : "outline"} 
                                      className={`flex-1 h-12 text-[10px] font-black rounded-xl uppercase ${form.electricityAccess === type ? "bg-primary border-none" : "border-2 border-slate-100 bg-slate-50/30 text-slate-400"}`}
                                      onClick={() => updateForm("electricityAccess", type)}
                                   >
                                      {type.replace("_", " ")}
                                   </Button>
                                ))}
                             </div>
                          </div>
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-1.5 font-black">
                                <label className="text-[10px] uppercase tracking-widest text-slate-400">Water Yield</label>
                                <Input placeholder="Inches" value={form.waterYieldInches} onChange={e => updateForm("waterYieldInches", e.target.value)} className="h-12 border-2 rounded-xl bg-slate-50/30" />
                              </div>
                              <div className="space-y-1.5 font-black">
                                <label className="text-[10px] uppercase tracking-widest text-slate-400">Road Frontage</label>
                                <Input placeholder="Meters" value={form.roadFrontageM} onChange={e => updateForm("roadFrontageM", e.target.value)} className="h-12 border-2 rounded-xl bg-slate-50/30" />
                              </div>
                            </div>
                          </div>
                       </div>
                     </div>
                  </div>

                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-6">
                    <label className="text-sm font-black uppercase tracking-widest text-slate-900 flex items-center gap-2">
                      <Layers className="h-5 w-5 text-purple-600" /> Strategic Context & Description
                    </label>
                    <textarea 
                      rows={6} 
                      placeholder="Discuss water potential, crop yields from previous seasons, boundary fencing details, and nearby public transport or highway access..." 
                      value={form.description} 
                      onChange={e => updateForm("description", e.target.value)}
                      className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 px-5 py-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none transition-all focus:border-primary/20" 
                    />
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button variant="outline" onClick={() => setStep(1)} className="h-14 px-8 rounded-2xl font-black uppercase text-[10px] tracking-widest border-2">← Back</Button>
                    <Button 
                      onClick={() => setStep(3)} 
                      className="flex-1 h-14 rounded-2xl font-black text-white bg-primary hover:bg-primary/90 shadow-xl shadow-primary/25 gap-3 uppercase tracking-widest text-[10px]"
                    >
                      Verify Legal Documents & Attach Media →
                    </Button>
                  </div>
                </div>

                <div className="space-y-6 lg:sticky lg:top-32">
                   <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-8 opacity-10">
                        <Calculator className="h-40 w-40" />
                      </div>
                      <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary mb-2">Live Buyer Preview</h3>
                      <h2 className="text-2xl font-black leading-tight tracking-tight mb-6">Investment Quotient</h2>
                      
                      <div className="space-y-6 relative z-10">
                        <div className="pb-6 border-b border-white/10">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Asset Value Elevation</p>
                          <p className="text-4xl font-black text-primary tracking-tighter">₹{(Number(form.price) / 10000000 || 0).toFixed(2)}<span className="text-xl">Cr</span></p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                           <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Price/Acre</p>
                              <p className="text-lg font-black text-white tracking-tight">₹{Math.round(Number(form.price) / (Number(form.acreage) || 1) / 100000 || 0).toFixed(1)}L</p>
                           </div>
                           <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Est. Trust Score</p>
                              <p className="text-lg font-black text-emerald-400 tracking-tight">{form.legalScore}%</p>
                           </div>
                        </div>

                        <div className="bg-primary/10 border border-primary/20 rounded-2xl p-4 flex items-start gap-4">
                           <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                           <p className="text-[10px] text-slate-300 leading-relaxed font-bold">
                             Higher detail accuracy (Soil type, road frontage) increase platform visibility by <span className="text-primary underline">3x</span>.
                           </p>
                        </div>
                      </div>
                   </div>

                   <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <HardHat className="h-4 w-4" /> Professional Services
                      </h4>
                      <p className="text-[11px] text-slate-600 font-bold leading-relaxed mb-4">Request a site visit from our drone team to capture high-res aerial boundary footage.</p>
                      <Button variant="outline" className="w-full h-12 rounded-xl text-[10px] font-black uppercase tracking-widest border-2">Book Drone Survey</Button>
                   </div>
                </div>
              </div>
            )}

            {/* ──── STEP 3: Legal Verification & Asset Media ──── */}
            {step === 3 && (
              <div className="max-w-5xl mx-auto space-y-10 pb-24">
                <div className="text-center">
                  <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-2 uppercase tracking-tighter">Validation & Imagery</h2>
                  <p className="text-slate-500 font-medium font-medium">Finalize your onboarding by attaching the legal backbone and visual assets.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-8">
                    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm relative overflow-hidden">
                       <div className="flex justify-between items-center mb-8">
                          <h3 className="text-lg font-black uppercase tracking-tight text-slate-900 flex items-center gap-3">
                            <ImageIcon className="h-6 w-6 text-blue-600" /> Visual Proofs
                          </h3>
                          <Badge className="bg-blue-50 text-blue-600 border-none font-bold">MIN 4 IMAGES</Badge>
                       </div>
                       
                       <div className="grid grid-cols-2 gap-4">
                        {[1, 2, 3, 4].map(i => (
                          <div key={i} className="aspect-[4/3] rounded-2xl border-4 border-dashed border-slate-100 flex flex-col items-center justify-center gap-3 bg-slate-50 hover:bg-slate-100 hover:border-blue-200 cursor-pointer transition-all group overflow-hidden">
                            <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                               <Upload className="h-5 w-5 text-slate-300 group-hover:text-blue-500" />
                            </div>
                            <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Asset Image {i}</span>
                          </div>
                        ))}
                      </div>
                      
                      <div className="mt-8 p-6 bg-slate-50 rounded-2xl border-2 border-slate-100 flex items-center justify-between">
                         <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-slate-900 flex items-center justify-center">
                               <Video className="h-5 w-5 text-white" />
                            </div>
                            <p className="text-xs font-black text-slate-900 uppercase">Interactive Video Tour</p>
                         </div>
                         <Button variant="ghost" className="text-[10px] font-black text-primary uppercase">Link Video →</Button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] border-4 border-primary/20 shadow-2xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-8 opacity-10">
                        <ShieldCheck className="h-32 w-32" />
                      </div>
                      <div className="relative z-10">
                        <h3 className="text-base font-black flex items-center gap-3 font-black uppercase tracking-widest text-primary mb-8">
                          <ShieldCheck className="h-6 w-6" /> Legal Audit Trail
                        </h3>
                        
                        <div className="space-y-4">
                          {[
                            { title: "Pattadar Passbook", req: true, hint: "Required for owner verification" },
                            { title: "RTC / 7-12 Extract", req: true, hint: "Proof of land usage type" },
                            { title: "Encumbrance (EC)", req: true, hint: "Last 15 years history" },
                            { title: "Soil Analysis Report", req: false, hint: "Boosts agronomic trust" },
                            { title: "FMB Survey Map", req: true, hint: "Confirms boundary scale" },
                          ].map((doc) => (
                            <div key={doc.title} className="p-5 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between group hover:bg-white/10 transition-all">
                              <div>
                                <p className="text-sm font-black text-white uppercase tracking-tight">{doc.title} {doc.req && <span className="text-primary">*</span>}</p>
                                <p className="text-[9px] text-slate-500 font-bold uppercase mt-1 tracking-widest">{doc.hint}</p>
                              </div>
                              <Button size="sm" variant="outline" className="h-10 px-4 rounded-xl text-[10px] bg-white/10 border-white/20 text-white font-black uppercase hover:bg-white hover:text-slate-900">
                                Attach File
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-emerald-600/5 border-4 border-emerald-600/10 rounded-[3rem] p-10 flex flex-col md:flex-row items-center gap-8 shadow-2xl relative overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent" />
                   <div className="h-20 w-20 rounded-[2rem] bg-emerald-600 flex items-center justify-center shrink-0 shadow-2xl shadow-emerald-600/30">
                      <Scale className="h-10 w-10 text-white" />
                   </div>
                   <div className="flex-1 text-center md:text-left relative z-10">
                      <h4 className="text-2xl font-black text-slate-900 leading-none mb-2">Final Identity & Asset Verification</h4>
                      <p className="text-base text-slate-600 font-medium">TrueAcre ensures 100% legal compliance. Your documents are encrypted and only accessible by authorized Verifiers.</p>
                   </div>
                   <div className="flex flex-col gap-3 w-full md:w-auto relative z-10">
                       <Button 
                         onClick={() => {
                           track("post_property_final_submission");
                           alert("Property Submitted for Legal Audit!");
                         }} 
                         className="h-16 px-12 rounded-2xl font-black text-white bg-emerald-600 hover:bg-emerald-700 shadow-xl shadow-emerald-600/30 gap-3 uppercase tracking-widest text-[12px]"
                       >
                         Execute Onboarding →
                       </Button>
                       <Button variant="ghost" onClick={() => setStep(2)} className="h-10 text-[10px] font-black text-slate-400 uppercase">Revise Farm Intelligence</Button>
                   </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </TooltipProvider>
    </RBACWrapper>
  );
}
