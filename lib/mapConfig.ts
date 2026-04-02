// Centralized Google Maps configuration
// All components must use the same libraries array to avoid the Loader reuse error

export const GOOGLE_MAPS_CONFIG = {
  id: 'google-map-script',
  googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
  libraries: ['drawing', 'places'] as ("drawing" | "places")[],
};
