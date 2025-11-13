import { cache } from "react";
import prisma from "lib/prisma";

export const getCategories = cache((slug?: string) => {
  return prisma.category.findMany({
    orderBy: {
      createdAt: "desc"
    },
    select: {
      id: true,
      name: true,
      slug: true
    },
    where: {
      level: 0,
      ...(slug && { NOT: { slug } })
    }
  });
});

export const getCategory = cache((slug: string) => {
  return prisma.category.findUnique({
    where: { slug },
    select: {
      id: true,
      name: true,
      slug: true,
      icon: true,
      isNew: true,
      isFeatured: true,
      parentCategoryId: true
    }
  });
});
