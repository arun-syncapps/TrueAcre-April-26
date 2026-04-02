// Seed data — mirrors Prisma schema for frontend mock rendering
// When connected to a real DB, this file is replaced by prisma/seed.ts queries

export type SoilType = 'RED' | 'BLACK_COTTON' | 'ALLUVIAL' | 'LATERITE' | 'MURRUM' | 'SANDY';
export type WaterSourceType = 'BOREWELL' | 'CANAL' | 'RIVER' | 'RAINFED' | 'DAM' | 'DRIP_IRRIGATION';
export type TitleStatus = 'CLEAR' | 'JOINT' | 'DISPUTED' | 'PATTADAR';
export type ListingStatus = 'DRAFT' | 'REVIEW' | 'ACTIVE' | 'SOLD' | 'EXPIRED';
export type ZoningType = 'AGRICULTURAL' | 'COMMERCIAL' | 'RESIDENTIAL' | 'MIXED_USE';
export type LeadStatus = 'NEW' | 'CONTACTED' | 'SITE_VISIT_SCHEDULED' | 'SITE_VISIT_DONE' | 'NEGOTIATING' | 'CLOSED_WON' | 'CLOSED_LOST';

// ─── LOCATIONS ──────────────────────────────────────────
export interface SeedLocation {
  id: string;
  name: string;
  slug: string;
  type: 'DISTRICT' | 'MANDAL' | 'VILLAGE';
  state: string;
  centerLat: number;
  centerLng: number;
  avgPricePerAcre: number;
  totalListings: number;
  dominantSoil: SoilType;
  avgWaterDepth: number;
  yoyGrowthPct: number;
  climate: string;
  topCrops: string[];
}

export const seedLocations: SeedLocation[] = [
  { id: "loc-vikarabad", name: "Vikarabad", slug: "vikarabad", type: "DISTRICT", state: "Telangana", centerLat: 17.3361, centerLng: 77.9048, avgPricePerAcre: 12, totalListings: 124, dominantSoil: "RED", avgWaterDepth: 150, yoyGrowthPct: 15, climate: "Semi-arid, 700mm rainfall", topCrops: ["Mango", "Chili", "Cotton"] },
  { id: "loc-nalgonda", name: "Nalgonda", slug: "nalgonda", type: "DISTRICT", state: "Telangana", centerLat: 17.0575, centerLng: 79.2690, avgPricePerAcre: 8, totalListings: 89, dominantSoil: "BLACK_COTTON", avgWaterDepth: 120, yoyGrowthPct: 10, climate: "Dry, 650mm rainfall", topCrops: ["Paddy", "Cotton", "Soybean"] },
  { id: "loc-warangal", name: "Warangal", slug: "warangal", type: "DISTRICT", state: "Telangana", centerLat: 18.0, centerLng: 79.58, avgPricePerAcre: 10, totalListings: 76, dominantSoil: "ALLUVIAL", avgWaterDepth: 160, yoyGrowthPct: 12, climate: "Tropical, 800mm rainfall", topCrops: ["Paddy", "Turmeric", "Chili"] },
  { id: "loc-rangareddy", name: "Ranga Reddy", slug: "ranga-reddy", type: "DISTRICT", state: "Telangana", centerLat: 17.2, centerLng: 78.1, avgPricePerAcre: 22, totalListings: 210, dominantSoil: "RED", avgWaterDepth: 180, yoyGrowthPct: 25, climate: "Semi-arid, 750mm rainfall", topCrops: ["Vegetables", "Flowers", "Dairy"] },
  { id: "loc-medak", name: "Medak", slug: "medak", type: "DISTRICT", state: "Telangana", centerLat: 17.8, centerLng: 78.2, avgPricePerAcre: 7, totalListings: 54, dominantSoil: "MURRUM", avgWaterDepth: 200, yoyGrowthPct: 9, climate: "Semi-arid, 680mm rainfall", topCrops: ["Maize", "Sorghum", "Millets"] },
  { id: "loc-suryapet", name: "Suryapet", slug: "suryapet", type: "DISTRICT", state: "Telangana", centerLat: 17.14, centerLng: 79.63, avgPricePerAcre: 9, totalListings: 65, dominantSoil: "BLACK_COTTON", avgWaterDepth: 100, yoyGrowthPct: 11, climate: "Tropical, 750mm rainfall", topCrops: ["Paddy", "Cotton", "Chili"] },
];

// ─── USERS ──────────────────────────────────────────────
export interface SeedUser {
  id: string;
  name: string;
  email: string;
  image?: string;
  phone: string;
  whatsapp: string;
  role: 'BUYER' | 'SELLER' | 'AGENT' | 'CORPORATE_INVESTOR' | 'SUPER_ADMIN' | 'VERIFIER';
  trustScore: number;
  responseRate: number;
  isOnboarded: boolean;
  kycStatus: 'APPROVED' | 'PENDING' | 'REJECTED' | 'NOT_SUBMITTED';
  bio: string;
  locationId?: string;
  joinedAt: string;
}

export const seedUsers: SeedUser[] = [
  { id: "user-admin", name: "Super Admin", email: "admin@trueacre.in", role: "SUPER_ADMIN", trustScore: 100, responseRate: 100, isOnboarded: true, kycStatus: "APPROVED", bio: "Platform Administrator", phone: "+910000000000", whatsapp: "+910000000000", joinedAt: "2024-01-01" },
  { id: "user-ravi", name: "Ravi Kumar Properties", email: "ravi@trueacre.in", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256", phone: "+919876543210", whatsapp: "+919876543210", role: "AGENT", trustScore: 98, responseRate: 95, isOnboarded: true, kycStatus: "APPROVED", bio: "15+ years in agricultural land investments across Telangana and AP. RERA certified.", locationId: "loc-rangareddy", joinedAt: "2024-02-15" },
  { id: "user-anitha", name: "Anitha Reddy", email: "anitha@gmail.com", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=256", phone: "+919988776655", whatsapp: "+919988776655", role: "SELLER", trustScore: 85, responseRate: 88, isOnboarded: true, kycStatus: "APPROVED", bio: "Family-owned farms across Vikarabad and Medak. Third-generation agriculturist.", locationId: "loc-vikarabad", joinedAt: "2024-03-20" },
  { id: "user-rajesh", name: "Rajesh Patel", email: "rajesh@agriinvest.co", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=256", phone: "+919123456789", whatsapp: "+919123456789", role: "CORPORATE_INVESTOR", trustScore: 92, responseRate: 70, isOnboarded: true, kycStatus: "APPROVED", bio: "Managing Director at AgriInvest Capital. Portfolio of ₹200Cr+ across South India.", joinedAt: "2024-04-10" },
  { id: "user-sneha", name: "Sneha Rao", email: "sneha.rao@gmail.com", role: "BUYER", trustScore: 40, responseRate: 0, isOnboarded: true, kycStatus: "PENDING", bio: "Looking for sustainable farm land near Hyderabad.", phone: "+918887776665", whatsapp: "+918887776665", joinedAt: "2026-03-25" },
];

// ─── PROPERTIES ─────────────────────────────────────────
export interface SeedProperty {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  pricePerAcre: number;
  acreage: number;
  soilType: SoilType;
  waterSource: WaterSourceType;
  waterYieldInches?: number;
  borewellDepth?: number;
  zoning: ZoningType;
  titleStatus: TitleStatus;
  listingStatus: ListingStatus;
  elevation: number;
  roadFrontageM?: number;
  roadType: string;
  centerLat: number;
  centerLng: number;
  distHighwayKm: number;
  distNearestTown: number;
  nearestTownName: string;
  features: string[];
  cropHistory: string[];
  image: string;
  mediaUrls: string[];
  ownerId: string;
  locationId: string;
  viewCount: number;
  inquiryCount: number;
  isFeatured: boolean;
  isTitleVerified: boolean;
  legalScore: number;
  listedAt: string;
}

export const seedProperties: SeedProperty[] = [
  {
    id: "prop-1", title: "Premium Red Soil Plot near Vikarabad", slug: "premium-red-soil-vikarabad",
    description: "Prime agricultural land with deep red soil ideal for mango orchards and paddy cultivation. Two operational borewells yielding 3-inch water supply. Clear road frontage on NH-44 service road. Fully fenced with 50+ mature mango trees already producing revenue.",
    price: 15000000, pricePerAcre: 1200000, acreage: 12.5, soilType: "RED", waterSource: "BOREWELL",
    waterYieldInches: 3, borewellDepth: 280, zoning: "AGRICULTURAL", titleStatus: "CLEAR",
    listingStatus: "ACTIVE", elevation: 1850, roadFrontageM: 60, roadType: "30ft black-top road",
    centerLat: 17.3361, centerLng: 77.9048, distHighwayKm: 4.2, distNearestTown: 8, nearestTownName: "Vikarabad",
    features: ["Fenced boundary", "2 Borewells", "Mango trees (50+)", "Electricity connection", "Survey settled", "Tractor shed"],
    cropHistory: ["Mango (2024)", "Paddy (2023)", "Chili (2022)"],
    image: "https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?q=80&w=800&auto=format&fit=crop",
    mediaUrls: ["https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?q=80&w=800"],
    ownerId: "user-anitha", locationId: "loc-vikarabad", viewCount: 1450, inquiryCount: 42, isFeatured: true, isTitleVerified: true, legalScore: 92, listedAt: "2026-03-15"
  },
  {
    id: "prop-2", title: "Fertile Black Cotton Farmland for Cash Crops", slug: "black-cotton-nalgonda",
    description: "Expansive black cotton soil perfect for cotton and soybean farming. Government canal irrigation with year-round water allocation. Flat terrain with drainage system installed. Includes tractor shed and workers quarters.",
    price: 32000000, pricePerAcre: 1280000, acreage: 25, soilType: "BLACK_COTTON", waterSource: "CANAL",
    zoning: "AGRICULTURAL", titleStatus: "CLEAR", listingStatus: "ACTIVE", elevation: 1420,
    roadFrontageM: 120, roadType: "40ft state highway approach",
    centerLat: 17.4811, centerLng: 78.6946, distHighwayKm: 2.1, distNearestTown: 15, nearestTownName: "Nalgonda",
    features: ["Canal irrigation", "Flat terrain", "Drainage system", "Tractor shed", "Workers quarters", "Grain storage"],
    cropHistory: ["Cotton (2024)", "Soybean (2023)", "Paddy (2022)"],
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop",
    mediaUrls: ["https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800"],
    ownerId: "user-ravi", locationId: "loc-nalgonda", viewCount: 890, inquiryCount: 28, isFeatured: true, isTitleVerified: true, legalScore: 88, listedAt: "2026-02-28"
  },
  {
    id: "prop-3", title: "High Yield Citrus Orchard near Warangal", slug: "citrus-orchard-warangal",
    description: "Compact but highly productive citrus orchard with 200+ mature sweet lime trees. Adjacent to Godavari tributary ensuring perennial water supply. Organic certified. Ideal for first-time farm investors looking for immediate revenue.",
    price: 4500000, pricePerAcre: 1125000, acreage: 4, soilType: "ALLUVIAL", waterSource: "RIVER",
    zoning: "AGRICULTURAL", titleStatus: "PATTADAR", listingStatus: "ACTIVE", elevation: 920,
    roadFrontageM: 30, roadType: "20ft gravel road",
    centerLat: 18.0, centerLng: 78.5, distHighwayKm: 8.5, distNearestTown: 22, nearestTownName: "Warangal",
    features: ["200+ fruit trees", "River proximity", "Drip irrigation", "Organic certified", "Established buyer network"],
    cropHistory: ["Sweet Lime (2024)", "Sweet Lime (2023)", "Sweet Lime (2022)"],
    image: "https://images.unsplash.com/photo-1533633310920-cc9bf1e7f9b0?q=80&w=800&auto=format&fit=crop",
    mediaUrls: ["https://images.unsplash.com/photo-1533633310920-cc9bf1e7f9b0?q=80&w=800"],
    ownerId: "user-anitha", locationId: "loc-warangal", viewCount: 2100, inquiryCount: 65, isFeatured: true, isTitleVerified: false, legalScore: 45, listedAt: "2026-03-20"
  },
];

// ─── LEADS ──────────────────────────────────────────────
export interface SeedLead {
  id: string;
  propertyId: string;
  buyerId: string;
  agentId?: string;
  status: LeadStatus;
  source: string;
  message: string;
  budget: string;
  createdAt: string;
}

export const seedLeads: SeedLead[] = [
  { id: "lead-1", propertyId: "prop-1", buyerId: "user-rajesh", agentId: "user-ravi", status: "NEW", source: "property_detail", message: "Interested in viewing this plot. Available this weekend?", budget: "₹1-2 Cr", createdAt: "2026-03-28" },
  { id: "lead-2", propertyId: "prop-2", buyerId: "user-rajesh", agentId: "user-ravi", status: "SITE_VISIT_SCHEDULED", source: "search_page", message: "Looking for large-scale paddy investment. Can you arrange a site visit?", budget: "₹4-6 Cr", createdAt: "2026-03-20" },
  { id: "lead-3", propertyId: "prop-3", buyerId: "user-rajesh", status: "NEGOTIATING", source: "agent_profile", message: "Organic certified farms interest us. What's the best price?", budget: "₹2-3 Cr", createdAt: "2026-03-15" },
];

// ─── HELPERS ────────────────────────────────────────────
export function getPropertyById(id: string) { return seedProperties.find(p => p.id === id); }
export function getPropertiesByLocation(locationId: string) { return seedProperties.filter(p => p.locationId === locationId); }
export function getPropertiesByOwner(ownerId: string) { return seedProperties.filter(p => p.ownerId === ownerId); }
export function getPropertiesBySlug(slug: string) { return seedProperties.find(p => p.slug === slug); }
export function getLocationBySlug(slug: string) { return seedLocations.find(l => l.slug === slug); }
export function getUserById(id: string) { return seedUsers.find(u => u.id === id); }
export function getVerifiedProperties() { return seedProperties.filter(p => p.isTitleVerified); }
export function getFeaturedProperties() { return seedProperties.filter(p => p.isFeatured); }
export function getLeadsByAgent(agentId: string) { return seedLeads.filter(l => l.agentId === agentId); }
export function getLeadsByBuyer(buyerId: string) { return seedLeads.filter(l => l.buyerId === buyerId); }

export function formatPrice(amount: number): string {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(0)} Lakhs`;
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function formatPricePerAcre(amount: number): string {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
  return `₹${amount.toLocaleString("en-IN")}`;
}
