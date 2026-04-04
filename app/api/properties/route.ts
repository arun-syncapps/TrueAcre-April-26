import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import slugify from "slugify";
import {
  ListingStatus,
  VerificationStatus,
  ZoningType,
  SoilType,
  WaterSourceType,
  TitleStatus,
} from "@prisma/client";
import { isPositiveNumber, sanitizeString, isValidLatitude, isValidLongitude } from "@/lib/security";

const VALID_SOIL_TYPES = Object.values(SoilType) as string[];
const VALID_WATER_SOURCES = Object.values(WaterSourceType) as string[];
const VALID_ZONING_TYPES = Object.values(ZoningType) as string[];
const VALID_TITLE_STATUSES = Object.values(TitleStatus) as string[];

const PAGINATION_DEFAULT_LIMIT = 20;
const PAGINATION_MAX_LIMIT = 50;
const PAGINATION_MIN_PAGE = 1;

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const {
      title,
      description,
      price,
      acreage,
      soilType,
      waterSource,
      zoning,
      titleStatus,
      centerLat,
      centerLng,
      nearestTownName,
      locationName,
    } = body;

    // --- Required field validation ---
    if (!title || typeof title !== "string" || !title.trim()) {
      return NextResponse.json({ error: "title is required" }, { status: 400 });
    }
    if (!description || typeof description !== "string" || !description.trim()) {
      return NextResponse.json({ error: "description is required" }, { status: 400 });
    }
    if (!isPositiveNumber(price)) {
      return NextResponse.json({ error: "price must be a positive number" }, { status: 400 });
    }
    if (!isPositiveNumber(acreage)) {
      return NextResponse.json({ error: "acreage must be a positive number" }, { status: 400 });
    }
    if (!isValidLatitude(centerLat)) {
      return NextResponse.json({ error: "centerLat must be a valid latitude (-90 to 90)" }, { status: 400 });
    }
    if (!isValidLongitude(centerLng)) {
      return NextResponse.json({ error: "centerLng must be a valid longitude (-180 to 180)" }, { status: 400 });
    }

    // --- Enum validation --- reject unknown values so clients get immediate feedback
    if (soilType && !VALID_SOIL_TYPES.includes(soilType)) {
      return NextResponse.json(
        { error: `soilType must be one of: ${VALID_SOIL_TYPES.join(", ")}` },
        { status: 400 }
      );
    }
    if (waterSource && !VALID_WATER_SOURCES.includes(waterSource)) {
      return NextResponse.json(
        { error: `waterSource must be one of: ${VALID_WATER_SOURCES.join(", ")}` },
        { status: 400 }
      );
    }
    if (zoning && !VALID_ZONING_TYPES.includes(zoning)) {
      return NextResponse.json(
        { error: `zoning must be one of: ${VALID_ZONING_TYPES.join(", ")}` },
        { status: 400 }
      );
    }
    if (titleStatus && !VALID_TITLE_STATUSES.includes(titleStatus)) {
      return NextResponse.json(
        { error: `titleStatus must be one of: ${VALID_TITLE_STATUSES.join(", ")}` },
        { status: 400 }
      );
    }

    const resolvedSoilType: SoilType = (soilType as SoilType) || SoilType.RED;
    const resolvedWaterSource: WaterSourceType = (waterSource as WaterSourceType) || WaterSourceType.BOREWELL;
    const resolvedZoning: ZoningType = (zoning as ZoningType) || ZoningType.AGRICULTURAL;
    const resolvedTitleStatus: TitleStatus = (titleStatus as TitleStatus) || TitleStatus.CLEAR;

    const parsedPrice = parseFloat(price);
    const parsedAcreage = parseFloat(acreage);

    // 1. Find or create location (upsert to avoid duplicates)
    const resolvedLocationName = sanitizeString(locationName || nearestTownName || "Vikarabad");
    const locationSlug = slugify(resolvedLocationName, { lower: true, strict: true });

    let location = await prisma.location.findFirst({
      where: { slug: locationSlug },
    });

    if (!location) {
      location = await prisma.location.create({
        data: {
          name: resolvedLocationName,
          slug: locationSlug,
          state: "Telangana",
          type: "VILLAGE",
        },
      });
    }

    // 2. Create Property
    const property = await prisma.property.create({
      data: {
        title: sanitizeString(title),
        slug: `${slugify(title, { lower: true, strict: true })}-${Date.now()}`,
        description: sanitizeString(description),
        price: parsedPrice,
        acreage: parsedAcreage,
        pricePerAcre: parsedPrice / parsedAcreage,
        soilType: resolvedSoilType,
        waterSource: resolvedWaterSource,
        zoning: resolvedZoning,
        titleStatus: resolvedTitleStatus,
        centerLat: parseFloat(centerLat),
        centerLng: parseFloat(centerLng),
        nearestTownName: nearestTownName ? sanitizeString(nearestTownName) : null,
        listingStatus: ListingStatus.DRAFT,
        verificationStatus: VerificationStatus.PENDING,
        ownerId: session.user.id,
        locationId: location.id,
      },
    });

    return NextResponse.json({ success: true, property });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to list property";
    console.error("Property Creation Error:", error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const ownerId = searchParams.get("ownerId");
    const page = Math.max(PAGINATION_MIN_PAGE, parseInt(searchParams.get("page") ?? "1", 10));
    const limit = Math.min(PAGINATION_MAX_LIMIT, Math.max(1, parseInt(searchParams.get("limit") ?? String(PAGINATION_DEFAULT_LIMIT), 10)));
    const skip = (page - 1) * limit;

    const where = ownerId ? { ownerId } : { listingStatus: ListingStatus.ACTIVE };

    const [properties, total] = await Promise.all([
      prisma.property.findMany({
        where,
        include: { location: true },
        orderBy: { createdAt: "desc" },
        take: limit,
        skip,
      }),
      prisma.property.count({ where }),
    ]);

    return NextResponse.json({
      properties,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error: unknown) {
    console.error("Property Fetch Error:", error);
    return NextResponse.json({ error: "Failed to fetch properties" }, { status: 500 });
  }
}
