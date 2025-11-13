import { cache } from "react";
import prisma from "lib/prisma";

export const getCategoryCollections = cache(() => {
  return prisma.categoryCollection.findMany({
    orderBy: { createdAt: "desc" },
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
