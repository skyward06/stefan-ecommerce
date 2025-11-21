import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import Credentials from "next-auth/providers/credentials";
import { CredentialsSignin } from "next-auth";

import prisma from "lib/prisma";
import authConfig from "./auth.config";

import { mergeCart } from "app/api/carts/merge-cart";
import { appConfig } from "utils/config";
import { comparePassword } from "lib/password";

class CustomError extends CredentialsSignin {
  code = "custom-error";
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  trustHost: true,
  providers: [
    ...authConfig.providers,
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize({ email, password }) {
        try {
          if (!email || !password) {
            throw new Error("Invalid username or password");
          }

          const user = await prisma.user.findUnique({
            where: { email: email as string }
          });

          if (!user) {
            throw new Error("Invalid username or password");
          }

          const verifyPassword = await comparePassword(
            password as string,
            user.password!
          );

          if (!verifyPassword) {
            throw new Error("Invalid username or password");
          }

          return {
            id: user.id,
            role: user.role,
            email: user.email,
            image: user.image,
            lastName: user.lastName,
            firstName: user.firstName,
            isVerified: user.isVerified
          };
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "An unknown error occurred";
          throw new CustomError(errorMessage);
        }
      }
    })
  ],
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
  }
});
