import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { sanitizeString } from "@/lib/security";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    const userId = (session?.user as { id?: string } | undefined)?.id;
    if (!userId) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }

    const body = await req.json();
    const { propertyId, message, visitDate, budget } = body;

    if (!propertyId || typeof propertyId !== "string") {
      return NextResponse.json({ error: "Property ID is required" }, { status: 400 });
    }

    // 1. Verify property exists and get owner/agent info
    const property = await prisma.property.findUnique({
      where: { id: propertyId },
      select: { ownerId: true, agencyId: true },
    });

    if (!property) {
      return NextResponse.json({ error: "Property not found" }, { status: 404 });
    }

    // 2. Create the Lead
    const lead = await prisma.lead.create({
      data: {
        propertyId,
        buyerId: userId,
        agentId: property.ownerId,
        message: message
          ? sanitizeString(message)
          : "Interested in further details and legal documents.",
        visitDate: visitDate ? new Date(visitDate) : null,
        budget: budget ? sanitizeString(String(budget)) : null,
        source: "property_detail_v3",
        status: visitDate ? "SITE_VISIT_SCHEDULED" : "NEW",
      },
    });

    // 3. Update property inquiry count
    await prisma.property.update({
      where: { id: propertyId },
      data: { inquiryCount: { increment: 1 } },
    });

    // 4. Create initial activity log
    await prisma.userActivity.create({
      data: {
        userId,
        event: "lead_generated",
        metadata: { leadId: lead.id, propertyId },
        page: `/property/${propertyId}`,
      },
    });

    return NextResponse.json({ success: true, leadId: lead.id });
  } catch (error: unknown) {
    console.error("Lead Generation Error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
