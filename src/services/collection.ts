import { cache } from "react";
import prisma from "lib/prisma";
import apiClient from "lib/api";

export const getAllCollections = cache((page = 1, take = 10, query = "") => {
  return prisma.collection.findMany({
    take,
    skip: (page - 1) * take,
    orderBy: { createdAt: "desc" },
    where: {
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
      products: {
        select: {
          id: true
        }
      }
    }
  });
});

export const getCollectionsCount = cache((query = "") => {
  return prisma.collection.count({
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

export const getCollection = cache((slug: string) => {
  return prisma.collection.findUnique({
    where: { slug },
    select: {
      name: true,
      products: {
        select: {
          id: true,
          slug: true,
          name: true,
          price: true,
          rating: true,
          images: true,
          salePrice: true,
          _count: { select: { reviews: true } }
        }
      }
    }
  });
});

export const getCategoryCollection = cache((slug: string) => {
  return prisma.categoryCollection.findUnique({
    where: { slug },
    select: {
      id: true,
      name: true,
      categories: {
        select: {
          id: true,
          slug: true,
          name: true,
          image: true,
          icon: true,
          _count: {
            select: {
              products: true
            }
          }
        }
      }
    }
  });
});

interface Payload {
  name: string;
  products: string[];
}

export function createCollection(payload: Payload) {
  return apiClient.post("/collections", payload);
}

export function updateCollection(slug: string, payload: Payload) {
  return apiClient.patch(`/collections/${slug}`, payload);
}

export function deleteCollection(slug: string) {
  return apiClient.delete(`/collections/${slug}`);
}
