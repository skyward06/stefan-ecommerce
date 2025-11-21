import type { NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";

import { appConfig } from "utils/config";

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
    })
  ]
} satisfies NextAuthConfig;
