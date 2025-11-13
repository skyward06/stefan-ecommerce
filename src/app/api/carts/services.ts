import { Prisma } from "@prisma/client";
import prisma from "lib/prisma";

export function updateCartItem(id: string, data: Prisma.CartItemUpdateInput) {
  return prisma.cartItem.update({
    where: { id },
    data
  });
}

export function deleteCartItem(id: string) {
  return prisma.cartItem.delete({ where: { id } });
}
