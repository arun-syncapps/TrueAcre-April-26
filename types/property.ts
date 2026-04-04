/**
 * Shared TypeScript types for property-related data.
 * These mirror the Prisma schema and are safe to import in both client and
 * server components without pulling in the full @prisma/client bundle.
 */

export type ListingStatus = "DRAFT" | "REVIEW" | "ACTIVE" | "SOLD" | "EXPIRED" | "REJECTED";
export type VerificationStatus = "PENDING" | "IN_REVIEW" | "APPROVED" | "REJECTED";
export type ZoningType = "AGRICULTURAL" | "COMMERCIAL" | "RESIDENTIAL" | "MIXED_USE";
export type SoilType = "RED" | "BLACK_COTTON" | "ALLUVIAL" | "LATERITE" | "MURRUM" | "SANDY" | "CLAY";
export type WaterSourceType =
  | "BOREWELL"
  | "CANAL"
  | "RIVER"
  | "RAINFED"
  | "DAM"
  | "TANK"
  | "DRIP_IRRIGATION";
export type TitleStatus = "CLEAR" | "JOINT" | "DISPUTED" | "UNDER_LITIGATION" | "PATTADAR";

export interface PropertyLocation {
  id: string;
  name: string;
  slug: string;
  state: string;
  type: string;
}

/** Minimal property shape returned by GET /api/properties */
export interface PropertySummary {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  pricePerAcre: number | null;
  acreage: number;
  soilType: SoilType;
  waterSource: WaterSourceType;
  zoning: ZoningType;
  titleStatus: TitleStatus;
  listingStatus: ListingStatus;
  verificationStatus: VerificationStatus;
  isFeatured: boolean;
  viewCount: number;
  inquiryCount: number;
  centerLat: number;
  centerLng: number;
  nearestTownName: string | null;
  features: string[];
  cropHistory: string[];
  electricityAccess: boolean;
  createdAt: Date | string;
  updatedAt: Date | string;
  ownerId: string;
  locationId: string;
  location: PropertyLocation;
}

/** Shape expected by MapPreview and PropertyCard */
export interface MapProperty extends PropertySummary {
  coordinates: { lat: number; lng: number };
  isTitleVerified: boolean;
}
