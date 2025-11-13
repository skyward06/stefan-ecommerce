/**
 * REFERENCE::
 * https://next-auth.js.org/getting-started/typescript#main-module
 */

import { UserRole } from "@prisma/client";
import { DefaultSession } from "next-auth";
import { JWT } from "next-auth/jwt";

declare module "next-auth" {
  interface User {
    role?: UserRole;
    lastName?: string;
    firstName?: string;
    isVerified?: boolean;
  }

  interface Session {
    user: {
      id?: string;
      role?: UserRole;
      isVerified?: boolean;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: UserRole;
    isVerified?: boolean;
  }
}
