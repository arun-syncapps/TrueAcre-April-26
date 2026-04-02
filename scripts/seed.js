const { PrismaClient, ListingStatus, VerificationStatus, Role, SoilType, WaterSourceType, TitleStatus, ZoningType } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // 1. Create a Super Admin
  const admin = await prisma.user.upsert({
    where: { email: "admin@trueacre.in" },
    update: {},
    create: {
      email: "admin@trueacre.in",
      name: "TrueAcre Admin",
      role: "SUPER_ADMIN",
      isOnboarded: true,
      trustScore: 100,
    },
  });

  // 2. Create a Seller
  const seller = await prisma.user.upsert({
    where: { email: "ravi@trueacre.in" },
    update: {},
    create: {
      email: "ravi@trueacre.in",
      name: "Ravi Teja",
      role: "SELLER",
      phone: "9876543210",
      isOnboarded: true,
      trustScore: 85,
    },
  });

  // 3. Create Locations
  const vikarabad = await prisma.location.upsert({
    where: { slug: "vikarabad-telangana" },
    update: {},
    create: {
      name: "Vikarabad",
      slug: "vikarabad-telangana",
      state: "Telangana",
      type: "DISTRICT",
      centerLat: 17.3364,
      centerLng: 77.9048,
    },
  });

  const sangareddy = await prisma.location.upsert({
    where: { slug: "sangareddy-telangana" },
    update: {},
    create: {
      name: "Sangareddy",
      slug: "sangareddy-telangana",
      state: "Telangana",
      type: "DISTRICT",
      centerLat: 17.6133,
      centerLng: 78.0816,
    },
  });

  // 4. Create Properties
  const properties = [
    {
      title: "Premium Red Soil Plot near Vikarabad",
      description: "Highly fertile red soil land, perfect for fruit plantation like Mango or Guava. Perennial borewell water access and fenced boundaries.",
      price: 18500000,
      acreage: 5.2,
      soilType: "RED",
      waterSource: "BOREWELL",
      zoning: "AGRICULTURAL",
      titleStatus: "CLEAR",
      centerLat: 17.3450,
      centerLng: 77.9100,
      listingStatus: "ACTIVE",
      verificationStatus: "APPROVED",
      isFeatured: true,
      ownerId: seller.id,
      locationId: vikarabad.id,
    },
    {
      title: "Commercial Grade Land in Sangareddy",
      description: "Strategic location near the upcoming industrial corridor. Black cotton soil, suitable for multi-purpose usage.",
      price: 45000000,
      acreage: 12.0,
      soilType: "BLACK_COTTON",
      waterSource: "CANAL",
      zoning: "AGRICULTURAL",
      titleStatus: "CLEAR",
      centerLat: 17.6200,
      centerLng: 78.0900,
      listingStatus: "ACTIVE",
      verificationStatus: "APPROVED",
      isFeatured: false,
      ownerId: seller.id,
      locationId: sangareddy.id,
    }
  ];

  for (const p of properties) {
    await prisma.property.upsert({
      where: { slug: p.title.toLowerCase().replace(/ /g, "-") },
      update: {},
      create: {
        ...p,
        slug: p.title.toLowerCase().replace(/ /g, "-"),
        pricePerAcre: p.price / p.acreage,
      }
    });
  }

  console.log("Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
