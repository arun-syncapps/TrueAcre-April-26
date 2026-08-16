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
  { id: "loc-kamareddy", name: "Kamareddy", slug: "kamareddy", type: "DISTRICT", state: "Telangana", centerLat: 18.3, centerLng: 78.3, avgPricePerAcre: 11, totalListings: 42, dominantSoil: "RED", avgWaterDepth: 140, yoyGrowthPct: 13, climate: "Dry, 720mm rainfall", topCrops: ["Sugarcane", "Paddy", "Maize"] },
  { id: "loc-khammam", name: "Khammam", slug: "khammam", type: "DISTRICT", state: "Telangana", centerLat: 17.2473, centerLng: 80.1514, avgPricePerAcre: 14, totalListings: 94, dominantSoil: "ALLUVIAL", avgWaterDepth: 80, yoyGrowthPct: 18, climate: "Tropical, 900mm rainfall", topCrops: ["Chili", "Tobacco", "Paddy"] },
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
  { id: "user-admin", name: "Super Admin", email: "admin@trueacre.in", role: "SUPER_ADMIN", trustScore: 100, responseRate: 100, isOnboarded: true, kycStatus: "APPROVED", bio: "Platform Administrator overseeing regional transparency operations.", phone: "+910000000000", whatsapp: "+910000000000", joinedAt: "2024-01-01" },
  { id: "user-ravi", name: "Ravi Kumar Properties", email: "ravi@trueacre.in", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256", phone: "+919876543210", whatsapp: "+919876543210", role: "AGENT", trustScore: 98, responseRate: 95, isOnboarded: true, kycStatus: "APPROVED", bio: "15+ years in agricultural land investments across Telangana and AP. RERA certified. Specializes in multi-acre consolidated land acquisition for institutional clients.", locationId: "loc-rangareddy", joinedAt: "2024-02-15" },
  { id: "user-anitha", name: "Anitha Reddy", email: "anitha@gmail.com", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=256", phone: "+919988776655", whatsapp: "+919988776655", role: "SELLER", trustScore: 85, responseRate: 88, isOnboarded: true, kycStatus: "APPROVED", bio: "Family-owned farms across Vikarabad and Medak. Third-generation agriculturist focusing on drip-irrigated mango and citrus orchards. Committed to high-transparency transactions.", locationId: "loc-vikarabad", joinedAt: "2024-03-20" },
  { id: "user-rajesh", name: "Rajesh Patel", email: "rajesh@agriinvest.co", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=256", phone: "+919123456789", whatsapp: "+919123456789", role: "CORPORATE_INVESTOR", trustScore: 92, responseRate: 70, isOnboarded: true, kycStatus: "APPROVED", bio: "Managing Director at AgriInvest Capital. Expertise in high-yield distressed asset recovery and sustainable land management projects. Portfolio of ₹200Cr+ across South India.", joinedAt: "2024-04-10" },
  { id: "user-sneha", name: "Sneha Rao", email: "sneha.rao@gmail.com", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256", role: "BUYER", trustScore: 40, responseRate: 0, isOnboarded: true, kycStatus: "PENDING", bio: "Investment professional looking for sustainable farm land with good water security near Hyderabad for organic retreat and farming.", phone: "+918887776665", whatsapp: "+918887776665", joinedAt: "2026-03-25" },
  { id: "user-venkat", name: "Dr. Venkat Raman", email: "venkat@hospitallogistics.com", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256", role: "BUYER", trustScore: 78, responseRate: 100, isOnboarded: true, kycStatus: "APPROVED", bio: "Retired medical professional interested in community farming and high-quality red soil tracts for traditional crop propagation.", phone: "+919000100020", whatsapp: "+919000100020", joinedAt: "2024-11-12" },
  { id: "user-prakash", name: "Prakash Goud", email: "prakash@agriagent.in", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=256", role: "AGENT", trustScore: 95, responseRate: 98, isOnboarded: true, kycStatus: "APPROVED", bio: "Specialist in Kamareddy and Nizamabad regional data. Expert in title verification and survey assistance for large tracts.", phone: "+919440123456", whatsapp: "+919440123456", joinedAt: "2025-01-05" },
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
    description: "Prime agricultural land with deep red soil ideal for mango orchards and paddy cultivation. Two operational borewells yielding 3-inch water supply. Clear road frontage on NH-44 service road. Fully fenced with 50+ mature mango trees already producing revenue. High stability with clear title verification and active agricultural electricity connection.",
    price: 15000000, pricePerAcre: 1200000, acreage: 12.5, soilType: "RED", waterSource: "BOREWELL",
    waterYieldInches: 3, borewellDepth: 280, zoning: "AGRICULTURAL", titleStatus: "CLEAR",
    listingStatus: "ACTIVE", elevation: 1850, roadFrontageM: 60, roadType: "30ft black-top road",
    centerLat: 17.3361, centerLng: 77.9048, distHighwayKm: 4.2, distNearestTown: 8, nearestTownName: "Vikarabad",
    features: ["Fenced boundary", "2 Borewells", "Mango trees (50+)", "Electricity connection", "Survey settled", "Tractor shed"],
    cropHistory: ["Mango (2024)", "Paddy (2023)", "Chili (2022)"],
    image: "https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?q=80&w=800&auto=format&fit=crop",
    mediaUrls: ["https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?q=80&w=800"],
    ownerId: "user-anitha", locationId: "loc-vikarabad", viewCount: 1450, inquiryCount: 42, isFeatured: true, isTitleVerified: true, legalScore: 98, listedAt: "2026-03-15"
  },
  {
    id: "prop-2", title: "Fertile Black Cotton Farmland for Cash Crops", slug: "black-cotton-nalgonda",
    description: "Expansive black cotton soil perfect for cotton and soybean farming. Government canal irrigation with year-round water allocation. Flat terrain with drainage system installed. Includes professional tractor shed and workers quarters. Strategically located within 15km of the Nalgonda Market Yard.",
    price: 32000000, pricePerAcre: 1280000, acreage: 25, soilType: "BLACK_COTTON", waterSource: "CANAL",
    zoning: "AGRICULTURAL", titleStatus: "CLEAR", listingStatus: "ACTIVE", elevation: 1420,
    roadFrontageM: 120, roadType: "40ft state highway approach",
    centerLat: 17.0575, centerLng: 79.2690, distHighwayKm: 2.1, distNearestTown: 15, nearestTownName: "Nalgonda",
    features: ["Canal irrigation", "Flat terrain", "Drainage system", "Tractor shed", "Workers quarters", "Grain storage house"],
    cropHistory: ["Cotton (2024)", "Soybean (2023)", "Paddy (2022)"],
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop",
    mediaUrls: ["https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800"],
    ownerId: "user-ravi", locationId: "loc-nalgonda", viewCount: 890, inquiryCount: 28, isFeatured: true, isTitleVerified: true, legalScore: 94, listedAt: "2026-02-28"
  },
  {
    id: "prop-3", title: "High Yield Citrus Orchard near Warangal", slug: "citrus-orchard-warangal",
    description: "Compact but highly productive citrus orchard with 200+ mature sweet lime trees. Adjacent to Godavari tributary ensuring perennial water supply. Organic certified. Ideal for first-time farm investors looking for immediate revenue and professional management services.",
    price: 4500000, pricePerAcre: 1125000, acreage: 4, soilType: "ALLUVIAL", waterSource: "RIVER",
    zoning: "AGRICULTURAL", titleStatus: "PATTADAR", listingStatus: "ACTIVE", elevation: 920,
    roadFrontageM: 30, roadType: "20ft gravel road",
    centerLat: 18.0, centerLng: 79.58, distHighwayKm: 8.5, distNearestTown: 22, nearestTownName: "Warangal",
    features: ["200+ fruit trees", "River proximity", "Drip irrigation", "Organic certified", "Established buyer network"],
    cropHistory: ["Sweet Lime (2024)", "Sweet Lime (2023)", "Sweet Lime (2022)"],
    image: "https://images.unsplash.com/photo-1533633310920-cc9bf1e7f9b0?q=80&w=800&auto=format&fit=crop",
    mediaUrls: ["https://images.unsplash.com/photo-1533633310920-cc9bf1e7f9b0?q=80&w=800"],
    ownerId: "user-prakash", locationId: "loc-warangal", viewCount: 2100, inquiryCount: 65, isFeatured: true, isTitleVerified: true, legalScore: 82, listedAt: "2026-03-20"
  },
  {
    id: "prop-4", title: "Consolidated 50-Acre Grain Tract", slug: "rangareddy-large-tract",
    description: "Highly valuable consolidated land parcel in Ranga Reddy district. Excellent connectivity to Hyderabad via Outer Ring Road. Suitable for professional corporate farming or large-scale food processing units. Deep red soil with superior drainage metrics.",
    price: 110000000, pricePerAcre: 2200000, acreage: 50, soilType: "RED", waterSource: "BOREWELL",
    waterYieldInches: 4, borewellDepth: 350, zoning: "AGRICULTURAL", titleStatus: "CLEAR",
    listingStatus: "ACTIVE", elevation: 1980, roadFrontageM: 200, roadType: "Proposed 60ft link road",
    centerLat: 17.2, centerLng: 78.1, distHighwayKm: 1.5, distNearestTown: 12, nearestTownName: "Shabad",
    features: ["Contiguous block", "ORR Connectivity", "High water yield", "Secure fencing", "Security post"],
    cropHistory: ["Maize (2024)", "Fallow (2023)", "Sorghum (2022)"],
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop",
    mediaUrls: ["https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800"],
    ownerId: "user-ravi", locationId: "loc-rangareddy", viewCount: 3200, inquiryCount: 112, isFeatured: true, isTitleVerified: true, legalScore: 99, listedAt: "2026-04-01"
  },
  {
    id: "prop-5", title: "Chili Specialist Farm near Khammam", slug: "khammam-chili-farm",
    description: "Expertly maintained farm specializing in high-grade Teja Chili varieties. Rich alluvial soil with flood-safe elevation. Strategically located within the Khammam Chili processing hub. High return on investment via established export links.",
    price: 21000000, pricePerAcre: 1400000, acreage: 15, soilType: "ALLUVIAL", waterSource: "DAM",
    zoning: "AGRICULTURAL", titleStatus: "CLEAR", listingStatus: "ACTIVE", elevation: 750,
    roadFrontageM: 80, roadType: "Double lane asphalt road",
    centerLat: 17.2473, centerLng: 80.1514, distHighwayKm: 3.5, distNearestTown: 18, nearestTownName: "Khammam",
    features: ["Processing shed", "Export certified", "Labor quarters", "Drip system", "Solar power"],
    cropHistory: ["Teja Chili (2024)", "Tobacco (2023)", "Paddy (2022)"],
    image: "https://images.unsplash.com/photo-1533633310920-cc9bf1e7f9b0?q=80&w=800&auto=format&fit=crop",
    mediaUrls: ["https://images.unsplash.com/photo-1533633310920-cc9bf1e7f9b0?q=80&w=800"],
    ownerId: "user-rajesh", locationId: "loc-khammam", viewCount: 1150, inquiryCount: 38, isFeatured: false, isTitleVerified: true, legalScore: 91, listedAt: "2026-03-10"
  },
  {
    id: "prop-6", title: "Organic Turmeric Estate in Medak", slug: "medak-turmeric-estate",
    description: "Certified organic estate with 8 acres of high-curcumin turmeric cultivation. Integrated automated drip irrigation and 24/7 onsite perimeter security. Ideal for sustainable farming investors seeking long-term yield stability.",
    price: 9600000, pricePerAcre: 1200000, acreage: 8, soilType: "MURRUM", waterSource: "BOREWELL",
    waterYieldInches: 2.5, borewellDepth: 320, zoning: "AGRICULTURAL", titleStatus: "CLEAR",
    listingStatus: "ACTIVE", elevation: 1850, roadFrontageM: 45, roadType: "18ft gravel road",
    centerLat: 17.8, centerLng: 78.2, distHighwayKm: 6.2, distNearestTown: 14, nearestTownName: "Medak",
    features: ["Automated Drip", "Organic Certified", "Security Cams", "Storage Shed", "Mature Crops"],
    cropHistory: ["Turmeric (2024)", "Ginger (2023)", "Maize (2022)"],
    image: "https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?q=80&w=800&auto=format&fit=crop",
    mediaUrls: ["https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?q=80&w=800"],
    ownerId: "user-anitha", locationId: "loc-medak", viewCount: 640, inquiryCount: 18, isFeatured: false, isTitleVerified: true, legalScore: 95, listedAt: "2026-03-25"
  },
  {
    id: "prop-7", title: "Entry-Level Seed Plot near Kamareddy", slug: "kamareddy-entry-plot",
    description: "Perfect entry-level plot for organic retreat or hobby farming. Reliable water connection through local borewell network. Clean title with 30-year search report available. High potential for capital appreciation due to proximity to the Kamareddy industrial bypass.",
    price: 2200000, pricePerAcre: 1100000, acreage: 2, soilType: "RED", waterSource: "BOREWELL",
    waterYieldInches: 1.5, borewellDepth: 400, zoning: "AGRICULTURAL", titleStatus: "CLEAR",
    listingStatus: "ACTIVE", elevation: 1100, roadFrontageM: 20, roadType: "12ft village road",
    centerLat: 18.3, centerLng: 78.3, distHighwayKm: 9.5, distNearestTown: 5, nearestTownName: "Kamareddy",
    features: ["Clear Title", "Survey Marked", "Electricity near property", "Good road access"],
    cropHistory: ["Fallow (2024)", "Paddy (2023)", "Paddy (2022)"],
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop",
    mediaUrls: ["https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800"],
    ownerId: "user-prakash", locationId: "loc-kamareddy", viewCount: 420, inquiryCount: 9, isFeatured: false, isTitleVerified: true, legalScore: 92, listedAt: "2026-03-30"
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
  { id: "lead-1", propertyId: "prop-1", buyerId: "user-rajesh", agentId: "user-ravi", status: "NEW", source: "property_detail", message: "Interested in viewing this plot for our organic citrus project. Available this weekend?", budget: "₹1-2 Cr", createdAt: "2026-03-28" },
  { id: "lead-2", propertyId: "prop-2", buyerId: "user-venkat", agentId: "user-ravi", status: "SITE_VISIT_SCHEDULED", source: "search_page", message: "Looking for high-yield soil for traditional pulse propagation. Can we review the soil test reports?", budget: "₹4-6 Cr", createdAt: "2026-03-20" },
  { id: "lead-3", propertyId: "prop-3", buyerId: "user-sneha", agentId: "user-prakash", status: "NEGOTIATING", source: "agent_profile", message: "Love the citrus orchard setup. We have some questions about the organic certification audit trail.", budget: "₹0.5-1 Cr", createdAt: "2026-03-15" },
  { id: "lead-4", propertyId: "prop-4", buyerId: "user-rajesh", agentId: "user-ravi", status: "CONTACTED", source: "direct_outreach", message: "Evaluating large tracts for renewable energy integration alongside farming. Please share the topo survey.", budget: "₹10-15 Cr", createdAt: "2026-04-02" },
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
