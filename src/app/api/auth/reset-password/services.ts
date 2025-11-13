import prisma from "lib/prisma";

export function deletePasswordResetToken(userId: string) {
  return prisma.passwordReset.deleteMany({ where: { userId } });
}

export function updateUserPassword(id: string, password: string) {
  return prisma.user.update({ where: { id }, data: { password } });
}

export function findUser(id: string) {
  return prisma.user.findUnique({
    where: { id },
    select: { id: true }
  });
}

export function getPasswordResetToken(token: string) {
  return prisma.passwordReset.findFirst({
    where: {
      token,
      expires: { gt: new Date() }
    },
    include: {
      user: {
        select: { id: true }
      }
    }
  });
}
