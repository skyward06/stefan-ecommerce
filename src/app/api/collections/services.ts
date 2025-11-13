import { Prisma } from "@prisma/client";
import prisma from "lib/prisma";

export function getAllCollectionsWithProducts() {
  return prisma.collection.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      slug: true,
      products: {
        select: {
          id: true,
          name: true,
          images: true
        }
      }
    }
  });
}

export function getManyProducts(products: string[]) {
  return prisma.product.findMany({
    where: { id: { in: products } },
    select: { id: true }
  });
}

export function findCollectionBySlug(slug: string, select: Prisma.CollectionSelect) {
  return prisma.collection.findUnique({
    where: { slug },
    select
  });
}

export function updateCollectionBySlug(slug: string, data: Prisma.CollectionUpdateInput) {
  return prisma.collection.update({
    where: { slug },
    data
  });
}

export function createCollection(data: Prisma.CollectionCreateInput) {
  return prisma.collection.create({ data });
}

export function deleteCollectionBySlug(slug: string) {
  return prisma.collection.delete({ where: { slug } });
}
