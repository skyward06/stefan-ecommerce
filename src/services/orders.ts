import { cache } from "react";
import prisma from "lib/prisma";
import apiClient from "lib/api";

interface getOrdersOptions {
  page?: number;
  take?: number;
  query?: string;
  shopId?: string;
}

export const getOrders = cache(
  ({ page = 1, take = 10, query, shopId }: getOrdersOptions) => {
    return prisma.order.findMany({
      take,
      skip: (page - 1) * take,
      orderBy: { createdAt: "desc" },
      where: {
        ...(shopId && {
          shopId
        }),
        ...(query && {
          orderId: {
            contains: query,
            mode: "insensitive"
          }
        })
      },
      select: {
        id: true,
        status: true,
        orderId: true,
        createdAt: true,
        totalAmount: true,
        items: {
          select: { id: true }
        },
        payment: {
          select: { status: true }
        }
      }
    });
  }
);

type getOrdersCountOptions = Pick<getOrdersOptions, "query" | "shopId">;

export const getOrdersCount = cache(({ query, shopId }: getOrdersCountOptions) => {
  return prisma.order.count({
    where: {
      ...(shopId && {
        shopId
      }),
      ...(query && {
        orderId: {
          contains: query,
          mode: "insensitive"
        }
      })
    }
  });
});

export const getOrderById = cache((id: string) => {
  return prisma.order.findUnique({
    where: { id },
    select: {
      id: true,
      status: true,
      createdAt: true,
      updatedAt: true,
      isDelivered: true,
      deliveredAt: true,
      totalAmount: true,
      taxFee: true,
      subTotal: true,
      deliveryFee: true,
      items: {
        select: {
          id: true,
          price: true,
          quantity: true,
          productId: true,
          variantId: true,
          product: {
            select: {
              slug: true,
              name: true,
              images: true,
              reviews: {
                select: {
                  id: true,
                  rating: true,
                  userId: true,
                  comment: true,
                  createdAt: true,
                  productId: true
                }
              }
            }
          },
          variant: {
            select: {
              id: true,
              name: true,
              price: true
            }
          }
        }
      },
      deliveryAddress: {
        select: {
          name: true,
          phone: true,
          addressLine: true,
          city: { select: { id: true, name: true } },
          state: { select: { id: true, name: true } },
          country: { select: { id: true, name: true } }
        }
      },
      payment: {
        select: {
          status: true,
          paymentMethod: true,
          transactionId: true
        }
      },
      shippingRate: {
        select: { rate: true }
      },
      shippingMethod: {
        select: { name: true }
      }
    }
  });
});

export const getOrdersByUser = cache(
  ({ page, userId, pageSize }: { page: number; userId: string; pageSize: number }) => {
    return prisma.order.findMany({
      take: pageSize,
      skip: (page - 1) * pageSize,
      orderBy: { createdAt: "desc" },
      where: {
        userId,
        status: { not: "PENDING" }
      },
      select: {
        id: true,
        status: true,
        createdAt: true,
        totalAmount: true,
        payment: {
          select: {
            status: true
          }
        }
      }
    });
  }
);

export const getUserOrdersCount = cache((userId: string) => {
  return prisma.order.count({
    where: {
      userId,
      status: { not: "PENDING" }
    }
  });
});

interface Payload {
  nonce: string;
  address: string;
  totalAmount: number;
  items: Array<{
    id: string;
    qty: number;
    slug: string;
    price: number;
    variantId?: string;
    variantName?: string;
  }>;
}

export function createOrder(data: Payload) {
  return apiClient.post("/orders", data);
}

export function deleteOrder(id: string) {
  return apiClient.delete(`/orders/${id}`);
}

export function updateOrderById(id: string, data: { status: string }) {
  return apiClient.patch(`/orders/${id}`, data);
}
