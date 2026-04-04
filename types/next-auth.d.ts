/**
 * NextAuth module augmentation — extends the built-in Session and JWT types
 * to include the custom fields (id, role, isOnboarded) that TrueAcre adds
 * during the jwt/session callbacks.
 *
 * Importing this file anywhere (or via tsconfig paths/includes) removes the
 * need for `as any` casts when reading session.user.id, .role, .isOnboarded.
 */

import type { DefaultSession, DefaultUser } from "next-auth";
import type { DefaultJWT } from "next-auth/jwt";
import type { Role } from "@prisma/client";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: Role;
      isOnboarded: boolean;
    } & DefaultSession["user"];
  }

  interface User extends DefaultUser {
    role?: Role;
    isOnboarded?: boolean;
  }
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    role?: Role;
    isOnboarded?: boolean;
  }
}
