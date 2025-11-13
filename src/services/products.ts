import { cache } from "react";
import prisma from "lib/prisma";
import apiClient from "lib/api";

export const getTopRatedProducts = cache((limit: number = 4) => {
  return prisma.product.findMany({
    take: limit,
    orderBy: {
      reviews: {
        _count: "desc"
      }
    },
    select: {
      id: true,
      name: true,
      slug: true,
      price: true,
      rating: true,
      images: true,
      salePrice: true,
      reviews: {
        select: {
          id: true
        }
      }
    }
  });
});

export const getRelatedProducts = cache((categoryId: string) => {
  return prisma.product.findMany({
    take: 4,
    where: {
      categoryId,
      isPublished: true,
      quantity: { gt: 0 }
    },
    select: {
      id: true,
      name: true,
      slug: true,
      price: true,
      rating: true,
      images: true,
      salePrice: true
    }
  });
});

export const getAllProducts = cache(
  async (page = 1, take = 10, query = "", shop = "") => {
    return prisma.product.findMany({
      take,
      skip: (page - 1) * take,
      orderBy: {
        createdAt: "desc"
      },
      where: {
        ...(query && {
          name: {
            contains: query,
            mode: "insensitive"
          }
        }),
        ...(shop && {
          shop: {
            name: {
              contains: shop,
              mode: "insensitive"
            }
          }
        })
      },
      select: {
        id: true,
        name: true,
        slug: true,
        price: true,
        images: true,
        createdAt: true,
        isPublished: true,
        shop: {
          select: {
            name: true
          }
        },
        brand: {
          select: {
            id: true,
            name: true
          }
        },
        category: {
          select: {
            id: true,
            name: true
          }
        }
      }
    });
  }
);

export const getProductsCount = cache((query = "") => {
  return prisma.product.count({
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

interface getProductsByShopOptions {
  shopId: string;
  page?: number;
  query?: string;
  take?: number;
}

export const getProductsByShop = cache(
  ({ shopId, page = 1, query = "", take = 10 }: getProductsByShopOptions) => {
    return prisma.product.findMany({
      take,
      skip: (page - 1) * take,
      orderBy: { createdAt: "desc" },
      where: {
        shopId,
        ...(query && {
          name: {
            contains: query,
            mode: "insensitive"
          }
        })
      },
      select: {
        id: true,
        name: true,
        slug: true,
        price: true,
        createdAt: true,
        images: true,
        isPublished: true,
        shop: {
          select: {
            name: true
          }
        },
        brand: {
          select: {
            id: true,
            name: true
          }
        },
        category: {
          select: {
            id: true,
            name: true
          }
        }
      }
    });
  }
);

export const getProductsCountByShop = cache(
  ({ shopId, query = "" }: Pick<getProductsByShopOptions, "shopId" | "query">) => {
    return prisma.product.count({
      where: {
        shopId,
        ...(query && {
          name: {
            contains: query,
            mode: "insensitive"
          }
        })
      }
    });
  }
);

interface Payload {
  id?: string;
  name?: string;
  unit?: string;
  price?: number;
  salePrice?: number;
  quantity?: number;
  brand?: string;
  category?: string;
  images?: string[];
  description?: string;
  isNew?: boolean;
  isFeatured?: boolean;
  isPublished?: boolean;
  flashDeals?: boolean;
  manufacturer?: string;
  shortDescription?: string;
  seoTitle?: string;
  seoDescription?: string;
  attributes?: (string | undefined)[];
  attributeValues?: string[];
  variants?: { id?: string; name?: string; price?: number; quantity?: number }[];
}

export function createProduct(data: Partial<Payload>) {
  return apiClient.post("/products", data);
}

export function updateProduct(slug: string, data: Payload) {
  return apiClient.patch(`/products/${slug}`, data);
}

export function deleteProduct(slug: string) {
  return apiClient.delete(`/products/${slug}`);
}
