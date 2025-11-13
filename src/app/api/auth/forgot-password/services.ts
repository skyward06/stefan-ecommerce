import crypto from "crypto";
import prisma from "lib/prisma";

export function createResetToken() {
  const token = crypto.randomBytes(32).toString("hex");
  const expires = new Date();
  expires.setMinutes(expires.getMinutes() + 5);
  return { token, expires };
}

export async function getUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
      email: true,
      lastName: true,
      firstName: true
    }
  });
}

export function updateOrCreateResetToken(userId: string, token: string, expires: Date) {
  return prisma.passwordReset.upsert({
    where: { userId },
    update: { token, expires },
    create: { userId, token, expires }
  });
}
