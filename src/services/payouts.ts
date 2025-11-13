import { cache } from "react";
import prisma from "lib/prisma";

export const getPayouts = cache((page = 1, take = 10, query = "") => {
  const isAmount = Number(query) > 0;

  return prisma.payout.findMany({
    take,
    skip: (page - 1) * take,
    where: {
      ...(query && {
        OR: [
          {
            message: {
              contains: query,
              mode: "insensitive"
            }
          },
          isAmount
            ? {
                amount: {
                  equals: Number(query)
                }
              }
            : {}
        ]
      })
    },
    orderBy: {
      createdAt: "desc"
    },
    select: {
      id: true,
      amount: true,
      status: true,
      message: true,
      createdAt: true
    }
  });
});

export const getPayoutsCount = cache((query = "") => {
  const isAmount = Number(query) > 0;

  return prisma.payout.count({
    where: {
      ...(query && {
        OR: [
          {
            message: {
              contains: query,
              mode: "insensitive"
            }
          },
          isAmount
            ? {
                amount: {
                  equals: Number(query)
                }
              }
            : {}
        ]
      })
    }
  });
});

export const getPayoutHistoryByShopId = cache((shopId: string) => {
  return prisma.payout.findMany({
    where: { shopId, status: "COMPLETED" },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      amount: true,
      createdAt: true,
      payoutMethod: true
    }
  });
});

export const getSellerPayments = cache((page = 1, take = 10, query = "") => {
  const isAmount = Number(query) > 0;

  return prisma.payout.findMany({
    take,
    skip: (page - 1) * take,
    where: {
      status: "COMPLETED",
      ...(query && {
        OR: [
          isAmount
            ? {
                amount: {
                  equals: Number(query)
                }
              }
            : {},
          {
            shop: {
              name: {
                contains: query,
                mode: "insensitive"
              }
            }
          }
        ]
      })
    },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      amount: true,
      payoutMethod: true,
      createdAt: true,
      shop: { select: { id: true, name: true } }
    }
  });
});

export const getSellerPaymentsCount = cache((query = "") => {
  const isAmount = Number(query) > 0;

  return prisma.payout.count({
    where: {
      status: "COMPLETED",
      ...(query && {
        OR: [
          isAmount
            ? {
                amount: {
                  equals: Number(query)
                }
              }
            : {},
          {
            shop: {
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

export const getPayoutRequests = cache((page = 1, take = 10, query = "") => {
  const isAmount = Number(query) > 0;

  return prisma.payout.findMany({
    take,
    skip: (page - 1) * take,
    where: {
      ...(query && {
        OR: [
          isAmount
            ? {
                amount: {
                  equals: Number(query)
                }
              }
            : {},
          {
            shop: {
              name: {
                contains: query,
                mode: "insensitive"
              }
            }
          }
        ]
      })
    },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      amount: true,
      status: true,
      message: true,
      createdAt: true,
      payoutMethod: true,
      transactionId: true,
      shop: {
        select: {
          id: true,
          name: true,
          sellerBalance: {
            select: {
              availableBalance: true
            }
          }
        }
      }
    }
  });
});

export const getPayoutRequestsCount = cache((query = "") => {
  const isAmount = Number(query) > 0;

  return prisma.payout.count({
    where: {
      ...(query && {
        OR: [
          isAmount
            ? {
                amount: {
                  equals: Number(query)
                }
              }
            : {},
          {
            shop: {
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
