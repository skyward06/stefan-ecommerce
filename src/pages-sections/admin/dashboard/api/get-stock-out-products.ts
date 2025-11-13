import { cache } from "react";
import prisma from "lib/prisma";

export const getStockOutProducts = cache(async () => {
  const products = await prisma.product.findMany({
    where: {
      isPublished: true,
      quantity: {
        equals: 0
      },
      shop: {
        stripeUserId: {
          not: null
        }
      }
    },
    orderBy: {
      createdAt: "desc"
    },
    select: {
      id: true,
      name: true,
      price: true,
      quantity: true
    }
  });

  return products;
});
