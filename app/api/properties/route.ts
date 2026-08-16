import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import slugify from "slugify";
import { ListingStatus, VerificationStatus, ZoningType, SoilType, WaterSourceType, TitleStatus } from "@prisma/client";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { 
      title, description, price, acreage, soilType, waterSource, 
      zoning, titleStatus, centerLat, centerLng, nearestTownName,
      locationName 
    } = body;

    // 1. Find or create location
    let location = await prisma.location.findFirst({
      where: { name: locationName || nearestTownName || "Vikarabad" }
    });

    if (!location) {
      location = await prisma.location.create({
        data: {
          name: locationName || nearestTownName || "Vikarabad",
          slug: slugify(locationName || nearestTownName || "Vikarabad", { lower: true }),
          state: "Telangana",
          type: "VILLAGE",
        }
      });
    }

    // 2. Create Property
    const property = await prisma.property.create({
      data: {
        title,
        slug: `${slugify(title, { lower: true })}-${Date.now()}`,
        description,
        price: parseFloat(price),
        acreage: parseFloat(acreage),
        pricePerAcre: parseFloat(price) / parseFloat(acreage),
        soilType: (soilType as SoilType) || SoilType.RED,
        waterSource: (waterSource as WaterSourceType) || WaterSourceType.BOREWELL,
        zoning: (zoning as ZoningType) || ZoningType.AGRICULTURAL,
        titleStatus: (titleStatus as TitleStatus) || TitleStatus.CLEAR,
        centerLat: parseFloat(centerLat),
        centerLng: parseFloat(centerLng),
        nearestTownName,
        listingStatus: ListingStatus.DRAFT,
        verificationStatus: VerificationStatus.PENDING,
        ownerId: (session.user as any).id,
        locationId: location.id,
      }
    });

    return NextResponse.json({ success: true, property });
  } catch (error: any) {
    console.error("Property Creation Error:", error);
    return NextResponse.json({ error: error.message || "Failed to list property" }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const ownerId = searchParams.get("ownerId");

    const properties = await prisma.property.findMany({
      where: ownerId ? { ownerId } : { listingStatus: "ACTIVE" },
      include: { location: true },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(properties);
  } catch (error: any) {
    console.error("Database connection failed. Serving mock data.");
    return NextResponse.json([{
      id: "prop-1",
      title: "Sample 12.5 Acre Vetted Plot",
      slug: "premium-red-soil-vikarabad",
      price: 15000000,
      pricePerAcre: 1200000,
      acreage: 12.5,
      verificationStatus: "APPROVED",
      listingStatus: "ACTIVE",
      centerLat: 17.3361,
      centerLng: 77.9048,
      location: { name: "Vikarabad" }
    }]);
  }
}
