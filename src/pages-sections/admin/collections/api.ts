import { cache } from "react";
import prisma from "lib/prisma";

export const getCollection = cache((slug: string) => {
  return prisma.collection.findUnique({
    where: { slug },
    select: {
      id: true,
      name: true,
      slug: true,
      products: {
        select: {
          id: true
        }
      }
    }
  });
});

export const getProducts = cache(() => {
  return prisma.product.findMany({
    where: {
      isPublished: true,
      quantity: {
        gt: 0
      }
      // shop: {
      //   stripeUserId: {
      //     not: null
      //   }
      // }
    },
    orderBy: {
      createdAt: "desc"
    },
    select: {
      id: true,
      name: true,
      images: true
    }
  });
});
