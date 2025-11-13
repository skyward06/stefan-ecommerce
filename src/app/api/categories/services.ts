import { Prisma } from "@prisma/client";
import prisma from "lib/prisma";

export function findCategoryBySlug(slug: string, select: Prisma.CategorySelect) {
  return prisma.category.findUnique({
    where: { slug },
    select
  });
}

export function findCategoryById(id: string, select: Prisma.CategorySelect) {
  return prisma.category.findUnique({
    where: { id },
    select
  });
}

export function findCategoryByIdWithInclude(id: string, include: Prisma.CategoryInclude) {
  return prisma.category.findUnique({
    where: { id },
    include
  });
}

export function createCategory(data: Prisma.CategoryCreateInput) {
  return prisma.category.create({ data });
}

export function updateCategory(slug: string, data: Prisma.CategoryUpdateInput) {
  return prisma.category.update({
    where: { slug },
    data
  });
}

export function deleteCategory(slug: string) {
  return prisma.category.delete({ where: { slug } });
}

export function findManyCategories() {
  return prisma.category.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      slug: true,
      icon: true,
      image: true,
      isNew: true,
      level: true,
      coverImage: true,
      isFeatured: true,
      parentCategoryId: true
    }
  });
}

export async function deleteCategoryWithChildren(categoryId: string) {
  const children = await prisma.category.findMany({
    where: {
      parentCategory: { id: categoryId }
    }
  });

  for (const child of children) {
    await deleteCategoryWithChildren(child.id);
  }

  await prisma.category.delete({
    where: { id: categoryId }
  });
}
