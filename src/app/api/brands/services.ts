import { Prisma } from "@prisma/client";
import prisma from "lib/prisma";

export function findManyBrands(select: Prisma.BrandSelect) {
  return prisma.brand.findMany({
    orderBy: { createdAt: "desc" },
    select
  });
}

export function findUniqueBrand(slug: string, select: Prisma.BrandSelect) {
  return prisma.brand.findUnique({
    where: { slug },
    select
  });
}

export function findUniqueBrandByName(name: string, id: string) {
  return prisma.brand.findFirst({
    where: {
      AND: [
        { name },
        {
          id: {
            not: id
          }
        }
      ]
    },
    select: { id: true }
  });
}

export function findUniqueCategory(categoryId: string) {
  return prisma.category.findUnique({
    where: { id: categoryId },
    select: { id: true }
  });
}

export function createBrand(data: Prisma.BrandCreateInput) {
  return prisma.brand.create({ data });
}

export function updateBrand(slug: string, data: Prisma.BrandUpdateInput) {
  return prisma.brand.update({
    where: { slug },
    data
  });
}

export function deleteBrand(slug: string) {
  return prisma.brand.delete({
    where: { slug }
  });
}
