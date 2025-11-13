import { Prisma, PrismaClient } from "@prisma/client";
import prisma from "lib/prisma";

export async function findManyVariants() {
  return prisma.productVariant.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      price: true,
      quantity: true,
      productId: true,
      attributeIDs: true,
      attributeValueIDs: true
    }
  });
}

export async function findUniqueProduct(productId: string) {
  return prisma.product.findUnique({
    where: { id: productId },
    select: { id: true }
  });
}

export async function findManyAttributeValues(attributeValueIds: string[]) {
  return prisma.productAttributeValue.findMany({
    where: { id: { in: attributeValueIds } },
    select: { id: true, value: true }
  });
}

export async function findManyAttributes(attributeIds: string[]) {
  return prisma.productAttribute.findMany({
    where: { id: { in: attributeIds } },
    select: { id: true, name: true }
  });
}

export function transaction<T>(callback: (tx: PrismaClient) => Promise<T>): Promise<T> {
  // @ts-ignore
  return prisma.$transaction(callback);
}

export async function findUniqueVariant({
  where,
  select
}: {
  where: Prisma.ProductVariantWhereUniqueInput;
  select: Prisma.ProductVariantSelect;
}) {
  return prisma.productVariant.findUnique({ where, select });
}

export async function findUniqueVariantBySku({
  sku,
  productId,
  variantId
}: {
  sku: string;
  productId: string;
  variantId: string;
}) {
  return prisma.productVariant.findFirst({
    where: { AND: [{ sku }, { productId }, { id: { not: variantId } }] },
    select: { id: true }
  });
}

export async function deleteOneVariant(id: string) {
  return prisma.productVariant.delete({ where: { id } });
}

export async function updateOneVariant({
  id,
  data
}: {
  id: string;
  data: Prisma.ProductVariantUpdateInput;
}) {
  return prisma.productVariant.update({ where: { id }, data });
}
