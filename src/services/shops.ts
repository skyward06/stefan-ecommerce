import { cache } from "react";
import prisma from "lib/prisma";
import apiClient from "lib/api";
import Shop from "models/Shop.model";

type UpdatePayload = Omit<Shop, "id" | "slug" | "status">;

export type ShopStatus = "PENDING" | "APPROVED" | "REJECTED";

export const getShopIdByUser = cache((userId: string) => {
  return prisma.shop.findUnique({
    where: { userId },
    select: { id: true }
  });
});

export const getShopByUser = cache((userId: string) => {
  return prisma.shop.findUnique({
    where: { userId },
    select: {
      id: true,
      logo: true,
      slug: true,
      name: true,
      phone: true,
      status: true,
      address: true,
      coverImage: true,
      twitterUrl: true,
      youtubeUrl: true,
      facebookUrl: true,
      instagramUrl: true,
      stripeUserId: true,
      seoTitle: true,
      seoKeywords: true,
      seoDescription: true
    }
  });
});

interface getShopsOptions {
  page?: number;
  take?: number;
  query?: string;
}

export const getShops = cache(({ page = 1, take = 10, query }: getShopsOptions) => {
  return prisma.shop.findMany({
    take,
    skip: (page - 1) * take,
    where: {
      ...(query && {
        OR: [
          {
            name: {
              contains: query,
              mode: "insensitive"
            }
          },
          {
            address: {
              contains: query,
              mode: "insensitive"
            }
          }
        ]
      })
    },

    select: {
      id: true,
      slug: true,
      logo: true,
      name: true,
      status: true,
      address: true,
      user: {
        select: {
          lastName: true,
          firstName: true
        }
      }
    }
  });
});

export const getShopsCount = cache((query?: string) => {
  return prisma.shop.count({
    where: {
      ...(query && {
        OR: [
          {
            name: {
              contains: query,
              mode: "insensitive"
            }
          },
          {
            address: {
              contains: query,
              mode: "insensitive"
            }
          }
        ]
      })
    }
  });
});

export const getApprovedShops = cache(() => {
  return prisma.shop.findMany({
    where: { status: "APPROVED" },
    select: {
      slug: true,
      name: true,
      logo: true,
      phone: true,
      address: true,
      coverImage: true
    }
  });
});

export const getShopBySlug = cache((slug: string) => {
  return prisma.shop.findUnique({
    where: { slug },
    select: {
      id: true,
      slug: true,
      name: true,
      logo: true,
      phone: true,
      userId: true,
      status: true,
      address: true,
      coverImage: true,
      twitterUrl: true,
      youtubeUrl: true,
      facebookUrl: true,
      instagramUrl: true,
      seoTitle: true,
      seoKeywords: true,
      seoDescription: true
    }
  });
});

export const getShopProducts = cache(
  async (shopId: string, page: number, pageSize: number) => {
    return prisma.product.findMany({
      where: {
        shopId,
        isPublished: true
      },
      select: {
        id: true,
        slug: true,
        name: true,
        price: true,
        rating: true,
        images: true,
        salePrice: true
      },
      take: pageSize,
      skip: (page - 1) * pageSize
    });
  }
);

export const getShopProductsCount = cache((shopId: string) => {
  return prisma.product.count({ where: { shopId } });
});

interface Payload {
  email: string;
  password: string;
  lastName: string;
  firstName: string;
  shopName: string;
  shopAddress: string;
  logo?: string;
  phone?: string;
  status?: string;
  coverImage?: string;
}

export function registerShop(data: Payload) {
  return apiClient.post("/shops", data);
}
