'use client';

import { useState, useCallback } from 'react';
import { GoogleMap, useJsApiLoader, MarkerF, InfoWindowF } from '@react-google-maps/api';
import { GOOGLE_MAPS_CONFIG } from '@/lib/mapConfig';
import { track, EVENTS } from '@/lib/analytics';
import { ShieldCheck, Droplet, ExternalLink, MapPin } from 'lucide-react';
import Link from 'next/link';
import type { MapProperty } from '@/types/property';

const containerStyle = { width: '100%', height: '100%' };
const defaultCenter = { lat: 17.3850, lng: 78.4867 };

const mapStyles = [
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
  { featureType: "water", stylers: [{ color: "#aadaff" }] },
  { featureType: "landscape.natural", stylers: [{ color: "#e8f5e9" }] },
];

interface MapPreviewProps {
  properties: MapProperty[];
  center?: { lat: number; lng: number };
  zoom?: number;
  singleProperty?: boolean;
}

export default function MapPreview({ properties, center, zoom = 9, singleProperty = false }: MapPreviewProps) {
  const { isLoaded, loadError } = useJsApiLoader(GOOGLE_MAPS_CONFIG);
  const [selectedPin, setSelectedPin] = useState<MapProperty | null>(null);

  const onLoad = useCallback((map: google.maps.Map) => {
    if (properties && properties.length > 1) {
      const bounds = new window.google.maps.LatLngBounds();
      properties.forEach((p) => p.coordinates && bounds.extend(p.coordinates));
      map.fitBounds(bounds, 60);
    }
  }, [properties]);

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const isInvalidKey = !apiKey || apiKey.includes('YOUR_GOOGLE') || apiKey.length < 5;

  if (loadError || isInvalidKey) {
    const lat = center ? center.lat : defaultCenter.lat;
    const lng = center ? center.lng : defaultCenter.lng;
    return (
      <div className="flex-1 w-full h-full min-h-[400px] bg-slate-100 relative group flex flex-col">
        <iframe 
          className="flex-1 w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700"
          style={{ border: 0 }}
          loading="lazy" 
          allowFullScreen 
          referrerPolicy="no-referrer-when-downgrade" 
          src={`https://maps.google.com/maps?q=${lat},${lng}&t=k&z=${zoom}&output=embed`}
        />
        <div className="absolute bottom-6 right-6 bg-slate-900/90 text-white text-[9px] font-black uppercase tracking-widest px-4 py-2 rounded-xl backdrop-blur border-2 border-white/10 pointer-events-none shadow-2xl">
          Satellite Fail-Safe Active
        </div>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="absolute inset-0 w-full h-full bg-slate-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
           <div className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
              <MapPin className="h-6 w-6 text-primary animate-pulse" />
           </div>
           <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Waking Up GIS Cluster...</p>
        </div>
      </div>
    );
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center || defaultCenter}
      zoom={zoom}
      onLoad={onLoad}
      options={{
        disableDefaultUI: true,
        zoomControl: true,
        mapTypeControl: singleProperty,
        styles: mapStyles,
      }}
    >
      {properties?.map((prop) => prop.coordinates && (
        <MarkerF
          key={prop.id}
          position={prop.coordinates}
          title={prop.title}
          onClick={() => {
            setSelectedPin(prop);
            track(EVENTS.MAP_PIN_CLICKED, { propertyId: prop.id, title: prop.title });
          }}
          icon={{
            path: google.maps.SymbolPath.CIRCLE,
            fillColor: prop.isTitleVerified ? "#16a34a" : "#0A66C2",
            fillOpacity: 1,
            strokeWeight: 4,
            strokeColor: "#fff",
            scale: 8,
          }}
        />
      ))}

      {selectedPin && (
        <InfoWindowF
          position={selectedPin.coordinates}
          onCloseClick={() => setSelectedPin(null)}
        >
          <div className="p-0 max-w-[240px] font-sans rounded-2xl overflow-hidden bg-white shadow-2xl">
            <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef" alt="" className="w-full h-32 object-cover" />
            <div className="p-4">
                <h4 className="font-black text-slate-900 leading-tight uppercase tracking-tight text-sm mb-1">{selectedPin.title}</h4>
                <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-3">₹{(selectedPin.price / 10000000 || 0).toFixed(1)}Cr</p>
                <div className="flex items-center gap-3 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                  <span className="flex items-center gap-1"><Droplet className="h-3 w-3 text-blue-500" /> {selectedPin.waterSource?.replace("_", " ")}</span>
                  <span>{selectedPin.acreage} Ac</span>
                </div>
                <Link href={`/property/${selectedPin.slug || selectedPin.id}`} className="block mt-4 text-[10px] font-black text-white bg-slate-900 rounded-lg py-2 px-3 text-center uppercase tracking-widest hover:bg-primary transition-colors">
                  View Asset Details →
                </Link>
            </div>
          </div>
        </InfoWindowF>
      )}
    </GoogleMap>
  );
}
