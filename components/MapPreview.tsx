'use client';

import { useState, useCallback } from 'react';
import { GoogleMap, useJsApiLoader, MarkerF, InfoWindowF } from '@react-google-maps/api';
import { formatPrice } from '@/lib/seedData';
import { GOOGLE_MAPS_CONFIG } from '@/lib/mapConfig';
import { track, EVENTS } from '@/lib/analytics';
import { ShieldCheck, Droplet, ExternalLink } from 'lucide-react';
import Link from 'next/link';

const containerStyle = { width: '100%', height: '100%' };
const defaultCenter = { lat: 17.3850, lng: 78.4867 };

const mapStyles = [
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
  { featureType: "water", stylers: [{ color: "#aadaff" }] },
  { featureType: "landscape.natural", stylers: [{ color: "#e8f5e9" }] },
];

interface MapProperty {
  id: string;
  title: string;
  image: string;
  acreage: number;
  waterSource: string;
  soilType: string;
  isTitleVerified: boolean;
  coordinates: { lat: number; lng: number };
  price?: number;
  nearestTownName?: string;
}

interface MapPreviewProps {
  properties?: MapProperty[];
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
      properties.forEach(p => bounds.extend(p.coordinates));
      map.fitBounds(bounds, 60);
    }
    track(EVENTS.PAGE_VIEW, { component: "google_map" });
  }, [properties]);

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const isInvalidKey = !apiKey || apiKey.includes('YOUR_GOOGLE') || apiKey.length < 5;

  // Graceful fallback for missing API key: Use iframe embed which doesn't need an API key
  if (loadError || isInvalidKey) {
    const lat = center ? center.lat : defaultCenter.lat;
    const lng = center ? center.lng : defaultCenter.lng;
    return (
      <div className="flex-1 w-full h-full min-h-[400px] bg-slate-100 relative group flex flex-col">
        <iframe 
          className="flex-1 w-full h-full"
          style={{ border: 0 }}
          loading="lazy" 
          allowFullScreen 
          referrerPolicy="no-referrer-when-downgrade" 
          src={`https://maps.google.com/maps?q=${lat},${lng}&t=k&z=${zoom}&output=embed`}
        />
        <div className="absolute bottom-4 right-4 bg-slate-900/80 text-white text-[10px] px-2 py-1 rounded backdrop-blur border border-slate-700 pointer-events-none shadow-sm">
          Fallback Satellite (Add API Key for interactive pins)
        </div>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="absolute inset-0 w-full h-full bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-slate-500 font-medium">Loading Map...</p>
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
      {properties?.map(prop => (
        <MarkerF
          key={prop.id}
          position={prop.coordinates}
          title={prop.title}
          onClick={() => {
            setSelectedPin(prop);
            track(EVENTS.MAP_PIN_CLICKED, { propertyId: prop.id, title: prop.title });
          }}
          icon={{
            path: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z",
            fillColor: prop.isTitleVerified ? "#16a34a" : "#0A66C2",
            fillOpacity: 1,
            strokeWeight: 1.5,
            strokeColor: "#fff",
            scale: 1.8,
            anchor: new google.maps.Point(12, 24),
          }}
        />
      ))}

      {selectedPin && (
        <InfoWindowF
          position={selectedPin.coordinates}
          onCloseClick={() => setSelectedPin(null)}
        >
          <div className="p-1 max-w-[220px] font-sans">
            <img src={selectedPin.image} alt="" className="w-full h-24 object-cover rounded-md mb-2" />
            <h4 className="font-semibold text-sm text-slate-900 leading-tight">{selectedPin.title}</h4>
            {selectedPin.price && <p className="text-primary font-bold text-sm mt-1">{formatPrice(selectedPin.price)}</p>}
            <div className="flex items-center gap-2 mt-1.5 text-xs text-slate-500">
              <span>{selectedPin.acreage} Ac</span>
              <span className="flex items-center gap-0.5"><Droplet className="h-3 w-3 text-blue-500" />{selectedPin.waterSource?.replace("_", " ")}</span>
            </div>
            {selectedPin.isTitleVerified && (
              <p className="text-xs text-green-600 font-medium mt-1.5 flex items-center gap-1"><ShieldCheck className="h-3 w-3" /> Verified Title</p>
            )}
            <Link href={`/property/${selectedPin.id}`} className="text-xs text-primary font-semibold mt-2 flex items-center gap-1 hover:underline">
              View Details <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
        </InfoWindowF>
      )}
    </GoogleMap>
  );
}
