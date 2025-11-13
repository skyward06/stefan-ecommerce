import { CredentialsSignin, type NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";

import prisma from "lib/prisma";

import { appConfig } from "utils/config";
import { comparePassword } from "lib/password";

class CustomError extends CredentialsSignin {
  code = "custom-error";
}

export default {
  providers: [
    Google({
      clientId: appConfig.google.clientId!,
      clientSecret: appConfig.google.clientSecret!,
      allowDangerousEmailAccountLinking: true,
      profile(profile) {
        return {
          email: profile.email,
          image: profile.picture,
          firstName: profile.given_name,
          lastName: profile.family_name,
          isVerified: profile.email_verified,
          lastLogin: new Date()
        };
      }
    }),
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
  ]
} satisfies NextAuthConfig;
