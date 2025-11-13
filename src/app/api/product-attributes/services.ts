import { Prisma } from "@prisma/client";
import prisma from "lib/prisma";

export async function getAllAttributes() {
  return prisma.productAttribute.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      slug: true,
      values: {
        select: {
          id: true,
          value: true
        }
      }
    }
  });
}

export async function findAllAttributeValues(values: string[]) {
  return prisma.productAttributeValue.findMany({
    where: { value: { in: values } },
    select: { id: true }
  });
}

export async function findAttributeBySlug(slug: string, select?: Prisma.ProductAttributeSelect) {
  return prisma.productAttribute.findUnique({
    where: { slug },
    select
  });
}

export async function createAttribute(data: Prisma.ProductAttributeCreateInput) {
  return prisma.productAttribute.create({ data });
}

export async function deleteAttribute(slug: string) {
  return prisma.productAttribute.delete({ where: { slug } });
}

export async function updateAttribute(slug: string, data: Prisma.ProductAttributeUpdateInput) {
  return prisma.productAttribute.update({ where: { slug }, data });
}
