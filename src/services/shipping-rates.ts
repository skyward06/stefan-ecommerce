import { cache } from "react";
import prisma from "lib/prisma";

// export const getAllShippingRates = cache(async () => {
//   return prisma.shippingRate.findMany({
//     select: { id: true, rate: true }
//   });
// });

export const getShippingRates = cache(async (page = 1, take = 10, query = "") => {
  return prisma.shippingRate.findMany({
    take,
    skip: (page - 1) * take,
    where: {
      ...(query && {
        OR: [
          {
            rate: {
              equals: Number(query)
            }
          },
          {
            shippingMethod: {
              name: {
                contains: query,
                mode: "insensitive"
              }
            }
          },
          {
            shippingZone: {
              name: {
                contains: query,
                mode: "insensitive"
              }
            }
          }
        ]
      })
    },
    orderBy: { createdAt: "asc" },
    select: {
      id: true,
      rate: true,
      shippingMethod: {
        select: {
          id: true,
          name: true
        }
      },
      shippingZone: {
        select: {
          id: true,
          name: true
        }
      }
    }
  });
});

export const getShippingRatesCount = cache(async (query = "") => {
  return prisma.shippingRate.count({
    where: {
      ...(query && {
        OR: [
          {
            rate: {
              equals: Number(query)
            }
          },
          {
            shippingMethod: {
              name: {
                contains: query,
                mode: "insensitive"
              }
            }
          },
          {
            shippingZone: {
              name: {
                contains: query,
                mode: "insensitive"
              }
            }
          }
        ]
      })
    }
  });
});
