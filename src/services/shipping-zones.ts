import { cache } from "react";
import prisma from "lib/prisma";

export const getAllShippingZones = cache(async () => {
  return prisma.shippingZone.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true }
  });
});

export const getShippingZones = cache(async (page = 1, take = 10, query = "") => {
  return prisma.shippingZone.findMany({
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
      cities: { select: { id: true, name: true } },
      states: { select: { id: true, name: true } },
      countries: { select: { id: true, name: true } },
      shippingMethods: { select: { id: true, name: true } }
    }
  });
});

export const getShippingZonesCount = cache(async (query = "") => {
  return prisma.shippingZone.count({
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
