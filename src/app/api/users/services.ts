import { Prisma } from "@prisma/client";
import prisma from "lib/prisma";

export function getAllUsers(where: Prisma.UserWhereInput) {
  return prisma.user.findMany({
    where,
    orderBy: { id: "desc" },
    select: {
      id: true,
      bio: true,
      role: true,
      email: true,
      image: true,
      phone: true,
      lastName: true,
      firstName: true,
      isVerified: true,
      dateOfBirth: true
    }
  });
}

export function findUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email },
    select: { id: true }
  });
}

export function findUserById(id: string, select?: Prisma.UserSelect) {
  return prisma.user.findUnique({
    where: { id },
    select
  });
}

export function createUser(data: Prisma.UserCreateInput) {
  return prisma.user.create({ data });
}

export function updateUser(id: string, data: Prisma.UserUpdateInput) {
  return prisma.user.update({
    where: { id },
    data
  });
}

export function deleteUser(id: string) {
  return prisma.user.delete({ where: { id } });
}
