import { cache } from "react";
import prisma from "lib/prisma";
import apiClient from "lib/api";

export const getBrand = cache((slug: string) => {
  return prisma.brand.findUnique({
    where: { slug },
    include: { category: true }
  });
});

export const getBrands = cache((page = 1, take = 10, query = "") => {
  return prisma.brand.findMany({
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
            category: {
              name: {
                contains: query,
                mode: "insensitive"
              }
            }
          }
        ]
      })
    },
    orderBy: {
      createdAt: "desc"
    },
    select: {
      id: true,
      name: true,
      slug: true,
      logo: true,
      isFeatured: true,
      category: {
        select: {
          id: true,
          name: true
        }
      }
    }
  });
});

export const getBrandsCount = cache((query = "") => {
  return prisma.brand.count({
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
            category: {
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

export const getFeaturedBrands = cache(() => {
  return prisma.brand.findMany({
    take: 2,
    where: { isFeatured: true },
    select: {
      id: true,
      slug: true,
      name: true,
      logo: true
    }
  });
});

export const getBrandsWithCategory = cache(() => {
  return prisma.brand.findMany({
    orderBy: { createdAt: "desc" },
    include: { category: true }
  });
});

export const getBrandsByCategory = cache((category: string) => {
  return prisma.brand.findMany({
    orderBy: { name: "asc" },
    where: {
      category: {
        slug: category
      }
    },
    select: {
      id: true,
      name: true,
      logo: true,
      slug: true
    }
  });
});

interface Payload {
  name: string;
  logo: string;
  isNew: boolean;
  categoryId: string;
  isFeatured: boolean;
}

export function createBrand(data: Payload) {
  return apiClient.post("/brands", data);
}

export function deleteBrand(slug: string) {
  return apiClient.delete(`/brands/${slug}`);
}

export function updateBrand(slug: string, data: Partial<Payload>) {
  return apiClient.patch(`/brands/${slug}`, data);
}
