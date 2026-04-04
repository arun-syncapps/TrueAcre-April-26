import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { Role, Language } from "@prisma/client";
import { isValidEmail, sanitizeString } from "@/lib/security";

const VALID_ROLES = Object.values(Role) as string[];
const VALID_LANGUAGES = Object.values(Language) as string[];

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, name, role, whatsapp, language, location, bio } = body;

    if (!email || !isValidEmail(email)) {
      return NextResponse.json({ error: "A valid email address is required" }, { status: 400 });
    }

    if (!role || !VALID_ROLES.includes(role)) {
      return NextResponse.json(
        { error: `role must be one of: ${VALID_ROLES.join(", ")}` },
        { status: 400 }
      );
    }

    const resolvedLanguage: Language =
      language && VALID_LANGUAGES.includes(language)
        ? (language as Language)
        : Language.ENGLISH;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
    });

    if (existingUser) {
      return NextResponse.json({ error: "User with this email already exists" }, { status: 400 });
    }

    // Create user
    const user = await prisma.user.create({
      data: {
        email: email.toLowerCase().trim(),
        name: name ? sanitizeString(name) : null,
        role: role as Role,
        whatsapp: whatsapp ? sanitizeString(whatsapp) : null,
        preferredLang: resolvedLanguage,
        bio: bio ? sanitizeString(bio) : null,
        isOnboarded: true,
        trustScore: role === Role.BUYER ? 40 : 10,
      },
    });

    return NextResponse.json({ success: true, user });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to create user";
    console.error("Registration Error:", error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
