export type FarmlandProperty = {
  id: string;
  title: string;
  price: string;
  priceNumeric: number; // in lakhs for calculations
  acreage: number;
  soilType: 'Black Cotton' | 'Red' | 'Alluvial' | 'Murrum' | 'Laterite';
  waterSource: 'Borewell' | 'Canal' | 'River' | 'Rainfed' | 'Dam';
  isTitleVerified: boolean;
  image: string;
  coordinates: { lat: number; lng: number };
  zoning: 'Agricultural' | 'Commercial' | 'Residential';
  description: string;
  district: string;
  state: string;
  listedDate: string;
  ownerType: 'Individual' | 'Agency';
  features: string[];
  roadAccess: string;
  elevation: number; // in feet
  nearestTown: string;
  distToHighway: number; // km
};

export const mockProperties: FarmlandProperty[] = [
  {
    id: "prop-1",
    title: "Premium Red Soil Plot near Vikarabad",
    price: "₹1.5 Cr",
    priceNumeric: 150,
    acreage: 12.5,
    soilType: "Red",
    waterSource: "Borewell",
    isTitleVerified: true,
    image: "https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?q=80&w=800&auto=format&fit=crop",
    coordinates: { lat: 17.3361, lng: 77.9048 },
    zoning: "Agricultural",
    description: "Prime agricultural land with deep red soil ideal for mango orchards and paddy cultivation. Two operational borewells yielding 3-inch water supply. Clear road frontage on NH-44 service road.",
    district: "Vikarabad",
    state: "Telangana",
    listedDate: "2026-03-15",
    ownerType: "Individual",
    features: ["Fenced boundary", "2 Borewells", "Mango trees (50+)", "Electricity connection", "Survey settled"],
    roadAccess: "30ft black-top road",
    elevation: 1850,
    nearestTown: "Vikarabad (8 km)",
    distToHighway: 4.2,
  },
  {
    id: "prop-2",
    title: "Fertile Black Cotton Farmland for Cash Crops",
    price: "₹3.2 Cr",
    priceNumeric: 320,
    acreage: 25,
    soilType: "Black Cotton",
    waterSource: "Canal",
    isTitleVerified: true,
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop",
    coordinates: { lat: 17.4811, lng: 78.6946 },
    zoning: "Agricultural",
    description: "Expansive black cotton soil perfect for cotton and soybean farming. Government canal irrigation with year-round water allocation. Flat terrain with excellent drainage system already installed.",
    district: "Nalgonda",
    state: "Telangana",
    listedDate: "2026-02-28",
    ownerType: "Agency",
    features: ["Canal irrigation", "Flat terrain", "Drainage system", "Tractor shed", "Workers quarters"],
    roadAccess: "40ft state highway approach",
    elevation: 1420,
    nearestTown: "Nalgonda (15 km)",
    distToHighway: 2.1,
  },
  {
    id: "prop-3",
    title: "High Yield Citrus Orchard near Warangal",
    price: "₹45 Lakhs",
    priceNumeric: 45,
    acreage: 4,
    soilType: "Alluvial",
    waterSource: "River",
    isTitleVerified: false,
    image: "https://images.unsplash.com/photo-1533633310920-cc9bf1e7f9b0?q=80&w=800&auto=format&fit=crop",
    coordinates: { lat: 18.0, lng: 78.5 },
    zoning: "Agricultural",
    description: "Compact but highly productive citrus orchard with 200+ mature sweet lime trees. Adjacent to Godavari tributary ensuring perennial water supply. Ideal for first-time farm investors.",
    district: "Warangal",
    state: "Telangana",
    listedDate: "2026-03-20",
    ownerType: "Individual",
    features: ["200+ fruit trees", "River proximity", "Drip irrigation", "Organic certified"],
    roadAccess: "20ft gravel road",
    elevation: 920,
    nearestTown: "Warangal (22 km)",
    distToHighway: 8.5,
  },
  {
    id: "prop-4",
    title: "Organic Farm with Advanced Drip Irrigation",
    price: "₹2.1 Cr",
    priceNumeric: 210,
    acreage: 8,
    soilType: "Red",
    waterSource: "Borewell",
    isTitleVerified: true,
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=800&auto=format&fit=crop",
    coordinates: { lat: 17.2, lng: 78.1 },
    zoning: "Agricultural",
    description: "Fully operational organic farm with Israeli-style automated drip irrigation, solar-powered fencing, and APEDA organic certification. Currently producing turmeric and chili with stable buyer contracts.",
    district: "Rangareddy",
    state: "Telangana",
    listedDate: "2026-03-01",
    ownerType: "Individual",
    features: ["Automated drip", "Solar fencing", "Organic certified", "Cold storage", "Pack house"],
    roadAccess: "30ft black-top road",
    elevation: 1650,
    nearestTown: "Shadnagar (5 km)",
    distToHighway: 3.0,
  },
  {
    id: "prop-5",
    title: "Paddy Field with Government Canal Water",
    price: "₹5.0 Cr",
    priceNumeric: 500,
    acreage: 30,
    soilType: "Black Cotton",
    waterSource: "Canal",
    isTitleVerified: true,
    image: "https://images.unsplash.com/photo-1589417387399-56b001a1c864?q=80&w=800&auto=format&fit=crop",
    coordinates: { lat: 16.9, lng: 78.9 },
    zoning: "Agricultural",
    description: "Large-scale paddy production land with assured Nagarjuna Sagar Left Canal water rights. Producing 2 crops annually with average yield of 28 quintals/acre. Excellent investment-grade property.",
    district: "Suryapet",
    state: "Telangana",
    listedDate: "2026-01-15",
    ownerType: "Agency",
    features: ["Canal water rights", "2-crop cycle", "Labour quarters", "Grain storage", "28q/acre yield"],
    roadAccess: "State highway frontage",
    elevation: 820,
    nearestTown: "Suryapet (12 km)",
    distToHighway: 0.5,
  },
  {
    id: "prop-6",
    title: "Undeveloped Land for Solar or Farmhouse",
    price: "₹85 Lakhs",
    priceNumeric: 85,
    acreage: 15,
    soilType: "Murrum",
    waterSource: "Rainfed",
    isTitleVerified: false,
    image: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?q=80&w=800&auto=format&fit=crop",
    coordinates: { lat: 17.8, lng: 78.2 },
    zoning: "Commercial",
    description: "Open terrain with mild undulation suitable for 2MW solar installation or luxury farmhouse project. Rocky substrate ideal for construction foundations. Scenic hilltop views of Medak fort.",
    district: "Medak",
    state: "Telangana",
    listedDate: "2026-03-25",
    ownerType: "Individual",
    features: ["Hilltop views", "Rocky foundation", "Solar potential", "Approach road", "Survey completed"],
    roadAccess: "15ft approach road",
    elevation: 2100,
    nearestTown: "Medak (18 km)",
    distToHighway: 12.0,
  },
  {
    id: "prop-7",
    title: "Coconut Plantation with Steady Revenue",
    price: "₹1.8 Cr",
    priceNumeric: 180,
    acreage: 10,
    soilType: "Laterite",
    waterSource: "Borewell",
    isTitleVerified: true,
    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=800&auto=format&fit=crop",
    coordinates: { lat: 15.8, lng: 78.0 },
    zoning: "Agricultural",
    description: "Revenue-generating coconut plantation with 400+ mature trees producing 15,000 nuts/year. Established buyer network with Tirupati copra market. Low maintenance, high passive income potential.",
    district: "Kurnool",
    state: "Andhra Pradesh",
    listedDate: "2026-02-10",
    ownerType: "Individual",
    features: ["400+ coconut trees", "15K nuts/year", "Drip irrigated", "Compound wall", "Watchman quarters"],
    roadAccess: "25ft village road",
    elevation: 1150,
    nearestTown: "Kurnool (25 km)",
    distToHighway: 6.0,
  },
  {
    id: "prop-8",
    title: "Premium Vineyard Plot in Nashik Belt",
    price: "₹4.5 Cr",
    priceNumeric: 450,
    acreage: 20,
    soilType: "Red",
    waterSource: "Dam",
    isTitleVerified: true,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop",
    coordinates: { lat: 19.9975, lng: 73.7898 },
    zoning: "Agricultural",
    description: "Located in India's premier wine-growing belt. Dam-fed irrigation with 12-month water guarantee. Existing grape cultivation infrastructure with cold chain access to Mumbai export market.",
    district: "Nashik",
    state: "Maharashtra",
    listedDate: "2026-03-10",
    ownerType: "Agency",
    features: ["Grape infrastructure", "Dam water", "Cold chain access", "Export market", "Winery potential"],
    roadAccess: "National highway adjacent",
    elevation: 1800,
    nearestTown: "Nashik (30 km)",
    distToHighway: 1.0,
  },
];

// Helper functions
export function getPropertyById(id: string): FarmlandProperty | undefined {
  return mockProperties.find(p => p.id === id);
}

export function getPropertiesByDistrict(district: string): FarmlandProperty[] {
  return mockProperties.filter(p => p.district.toLowerCase() === district.toLowerCase());
}

export function getPropertiesByState(state: string): FarmlandProperty[] {
  return mockProperties.filter(p => p.state.toLowerCase() === state.toLowerCase());
}

export function getVerifiedProperties(): FarmlandProperty[] {
  return mockProperties.filter(p => p.isTitleVerified);
}

export function formatPricePerAcre(property: FarmlandProperty): string {
  const perAcre = property.priceNumeric / property.acreage;
  return perAcre >= 100 ? `₹${(perAcre / 100).toFixed(1)} Cr` : `₹${perAcre.toFixed(1)}L`;
}
