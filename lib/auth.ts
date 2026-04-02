import { AuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
// import { PrismaAdapter } from "@auth/prisma-adapter";
// import prisma from "@/lib/prisma";

export const authOptions: AuthOptions = {
  // When DB is connected, uncomment: adapter: PrismaAdapter(prisma) as any,
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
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
        (session.user as any).id = token.sub;
        (session.user as any).role = token.role || "BUYER";
        (session.user as any).isOnboarded = token.isOnboarded || false;
      }
      return session;
    },
    async jwt({ token, user, trigger, session }) {
      if (user) {
        // When DB is connected, fetch role from prisma:
        // const dbUser = await prisma.user.findUnique({ where: { id: user.id }, select: { role: true, isOnboarded: true } });
        token.role = "BUYER";
        token.isOnboarded = false;
      }
      if (trigger === "update" && session) {
        token.role = session.role;
        token.isOnboarded = session.isOnboarded;
      }
      return token;
    },
  },
  secret: process.env.NEXTAUTH_SECRET || "trueacre-dev-secret",
};
