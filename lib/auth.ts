/// <reference path="../types/next-auth.d.ts" />
import { AuthOptions } from "next-auth";
import { JWT } from "next-auth/jwt";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import prisma from "@/lib/prisma";
import { Role } from "@prisma/client";

// Fail fast at startup — never fall back to a hardcoded secret.
if (!process.env.NEXTAUTH_SECRET) {
  throw new Error(
    "Missing required environment variable: NEXTAUTH_SECRET\n" +
      "Generate one with: openssl rand -base64 32"
  );
}

interface JWTCallbackParams {
  token: JWT;
  user?: { id: string };
  trigger?: string;
  session?: { role?: Role; isOnboarded?: boolean };
}

export const authOptions: AuthOptions = {
  // PrismaAdapter types are compatible; the cast keeps older @auth/prisma-adapter versions happy.
  adapter: PrismaAdapter(prisma) as any,
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
      allowDangerousEmailAccountLinking: false,
    }),
  ],
  pages: {
    signIn: "/login",
    newUser: "/register",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub ?? "";
        session.user.role = (token.role as Role) ?? Role.BUYER;
        session.user.isOnboarded = (token.isOnboarded as boolean) ?? false;
      }
      return session;
    },
    async jwt({ token, user, trigger, session }: JWTCallbackParams) {
      if (user) {
        const dbUser = await prisma.user.findUnique({
          where: { id: user.id },
          select: { role: true, isOnboarded: true },
        });
        token.role = dbUser?.role ?? Role.BUYER;
        token.isOnboarded = dbUser?.isOnboarded ?? false;
      }
      if (trigger === "update" && session) {
        if (session.role) token.role = session.role;
        if (session.isOnboarded !== undefined) token.isOnboarded = session.isOnboarded;
      }
      return token;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};
