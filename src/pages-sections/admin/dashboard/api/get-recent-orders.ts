import { cache } from "react";
import prisma from "lib/prisma";

export const getRecentOrders = cache(async () => {
  const orders = await prisma.order.findMany({
    take: 5,
    orderBy: {
      createdAt: "desc"
    },
    select: {
      id: true,
      items: true,
      totalAmount: true,
      payment: {
        select: {
          status: true
        }
      }
    }
  });

  return orders.map((order) => ({
    id: order.id,
    amount: order.totalAmount,
    items: order.items.length,
    paymentStatus: order.payment?.status
  }));
});
