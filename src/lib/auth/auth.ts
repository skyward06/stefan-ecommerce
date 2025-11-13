import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";

import prisma from "lib/prisma";
import authConfig from "./auth.config";

import { mergeCart } from "app/api/carts/merge-cart";
import { appConfig } from "utils/config";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  events: {
    // async linkAccount({ user }) {
    //   await prisma.user.update({
    //     where: { id: user.id },
    //     data: {
    //       updatedAt: new Date(),
    //       emailVerified: new Date()
    //     }
    //   });
    // },

    async linkAccount({ account, profile }) {
      if (account?.provider === "google" && profile) {
        // check if user already exists with same email
        const user = await prisma.user.findUnique({
          where: { email: profile.email! },
          select: { id: true }
        });

        // if user exists, update the emailVerified field
        if (user) {
          await prisma.user.update({
            where: { id: user.id },
            data: { emailVerified: new Date() }
          });
        }
      }
    },

    async signIn({ user }) {
      try {
        const cookies = await (await import("next/headers")).cookies();
        const sessionId = cookies.get("sessionId")?.value;

        if (sessionId && user?.id) {
          await mergeCart(user.id, sessionId);
          cookies.delete("sessionId");
        }

        // UPDATE LAST LOGIN
        await prisma.user.update({
          where: { id: user.id },
          data: { lastLogin: new Date() }
        });
      } catch (error) {
        console.error("Sign-in event error:", error);
      }
    }
  },

  callbacks: {
    async jwt({ token, user, trigger }) {
      if (trigger === "update" && token && token.sub) {
        const user = await prisma.user.findUnique({ where: { id: token.sub } });
        if (!user) return token;

        token.id = user.id;
        token.role = user.role;
        token.image = user.image;
        token.isVerified = user.isVerified;
        token.name = `${user.firstName} ${user.lastName}`;
      }

      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.image = user.image;
        token.isVerified = user.isVerified;
        token.name = `${user.firstName} ${user.lastName}`;
      }

      return token;
    },

    async session({ session, token }) {
      if (session && session.user) {
        session.user.id = token.sub!;
        session.user.role = token.role;
        session.user.name = token.name;
        session.user.image = token.image as string;
        session.user.isVerified = token.isVerified;
      }

      return session;
    }
  },
  pages: {
    error: appConfig.auth.error,
    signIn: appConfig.auth.login,
    signOut: appConfig.auth.afterLogout,
    newUser: appConfig.auth.newUser
  },
  ...authConfig
});
