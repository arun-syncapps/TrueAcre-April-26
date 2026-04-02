import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { Role, Language } from "@prisma/client";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, name, role, whatsapp, language, location, bio } = body;

    if (!email || !role) {
      return NextResponse.json({ error: "Email and Role are required" }, { status: 400 });
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json({ error: "User with this email already exists" }, { status: 400 });
    }

    // Create user
    const user = await prisma.user.create({
      data: {
        email,
        name,
        role: role as Role,
        whatsapp,
        preferredLang: (language as Language) || Language.ENGLISH,
        bio,
        isOnboarded: true,
        trustScore: role === "BUYER" ? 40 : 10, // Starting score
      },
    });

    return NextResponse.json({ success: true, user });
  } catch (error: any) {
    console.error("Registration Error:", error);
    return NextResponse.json({ error: error.message || "Failed to create user" }, { status: 500 });
  }
}
