import apiClient from "lib/api";
import prisma from "lib/prisma";

export function getPasswordResetToken(token: string) {
  return prisma.passwordReset.findUnique({
    where: { token: token },
    select: { id: true }
  });
}

export function resetPassword(token: string, password: string) {
  return apiClient.post("/auth/reset-password", { token, password });
}

export async function forgotPassword(email: string) {
  return apiClient.post("/auth/forgot-password", { email });
}
