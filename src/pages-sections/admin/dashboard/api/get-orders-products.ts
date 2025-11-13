import { cache } from "react";
import prisma from "lib/prisma";

export const getTotalOrdersAndProducts = cache(async () => {
  const [orders, products] = await Promise.all([
    prisma.order.count(),
    prisma.product.count()
  ]);

  return { orders, products };
});
