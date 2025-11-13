import { cache } from "react";
import prisma from "lib/prisma";

export const getAllShippingMethod = cache(async () => {
  return prisma.shippingMethod.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true }
  });
});

export const getShippingMethods = cache(async (page = 1, take = 10, query = "") => {
  return prisma.shippingMethod.findMany({
    take,
    skip: (page - 1) * take,
    where: {
      ...(query && {
        name: {
          contains: query,
          mode: "insensitive"
        }
      })
    },
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      shippingRates: {
        orderBy: { createdAt: "asc" },
        select: { id: true, rate: true }
      }
    }
  });
});

export const getShippingMethodsCount = cache(async (query = "") => {
  return prisma.shippingMethod.count({
    where: {
      ...(query && {
        name: {
          contains: query,
          mode: "insensitive"
        }
      })
    }
  });
});
