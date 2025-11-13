import { Prisma } from "@prisma/client";
import prisma from "lib/prisma";

export function findUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email },
    select: { id: true }
  });
}

export function createUser(data: Prisma.UserCreateInput) {
  return prisma.user.create({ data });
}

export function getAllShops() {
  return prisma.shop.findMany();
}

export function findShopBySlug(slug: string, select?: Prisma.ShopSelect) {
  return prisma.shop.findUnique({ where: { slug }, select });
}

export function createShop(data: Prisma.ShopCreateInput) {
  return prisma.shop.create({ data });
}

export function updateShop(slug: string, data: Prisma.ShopUpdateInput) {
  return prisma.shop.update({ where: { slug }, data });
}

export function deleteShop(slug: string) {
  return prisma.shop.delete({ where: { slug } });
}
