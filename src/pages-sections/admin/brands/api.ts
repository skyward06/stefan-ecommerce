import { cache } from "react";
import prisma from "lib/prisma";

export const getCategories = cache(() => {
  return prisma.category.findMany({
    orderBy: {
      createdAt: "desc"
    },
    select: {
      id: true,
      name: true
    }
  });
});

export const getBrand = cache((slug: string) => {
  return prisma.brand.findUnique({
    where: { slug },
    select: {
      id: true,
      name: true,
      logo: true,
      slug: true,
      isNew: true,
      isFeatured: true,
      categoryId: true
    }
  });
});
