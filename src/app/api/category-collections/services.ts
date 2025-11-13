import { Prisma } from "@prisma/client";
import prisma from "lib/prisma";

export async function getAllCategoryCollectionsWithCategories() {
  return prisma.categoryCollection.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      slug: true,
      categories: {
        select: {
          id: true,
          name: true,
          image: true
        }
      }
    }
  });
}

export async function getManyCategories(categories: string[]) {
  return prisma.category.findMany({
    where: { id: { in: categories } },
    select: { id: true }
  });
}

export async function findCategoryCollectionBySlug(
  slug: string,
  select: Prisma.CategoryCollectionSelect
) {
  return prisma.categoryCollection.findUnique({ where: { slug }, select });
}

export async function updateCategoryCollectionBySlug(
  slug: string,
  data: Prisma.CategoryCollectionUpdateInput
) {
  return prisma.categoryCollection.update({ where: { slug }, data });
}

export async function createCategoryCollection(
  data: Prisma.CategoryCollectionCreateInput
) {
  return prisma.categoryCollection.create({ data });
}

export async function deleteCategoryCollectionBySlug(slug: string) {
  return prisma.categoryCollection.delete({ where: { slug } });
}
