import { cache } from "react";
import prisma from "lib/prisma";

export const getCategoryCollection = cache((slug: string) => {
  return prisma.categoryCollection.findUnique({
    where: { slug },
    select: {
      id: true,
      name: true,
      slug: true,
      categories: {
        select: {
          id: true,
          name: true
        }
      }
    }
  });
});

export const getCategories = cache(() => {
  return prisma.category.findMany({
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true }
  });
});
