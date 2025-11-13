import { cache } from "react";
import prisma from "lib/prisma";

export const getLatestCategories = cache(() => {
  return prisma.category.findMany({
    take: 12,
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true, slug: true, icon: true }
  });
});

export const getCategories = cache((page = 1, take = 10, query = "") => {
  return prisma.category.findMany({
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
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      icon: true,
      slug: true,
      level: true,
      isFeatured: true,
      parentCategory: {
        select: {
          name: true
        }
      }
    }
  });
});

export const getCategoriesCount = cache((query = "") => {
  return prisma.category.count({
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

export const getCategoriesOrderByAsc = cache(() => {
  return prisma.category.findMany({
    where: { level: 0 },
    orderBy: { name: "asc" },
    select: { id: true, name: true, slug: true }
  });
});

export const getBrandsGroupByCategory = cache(() => {
  return prisma.category.findMany({
    select: {
      id: true,
      name: true,
      brands: {
        select: {
          name: true,
          slug: true
        }
      }
    },
    where: {
      brands: {
        some: {} // Only include categories that have brands
      }
    }
  });
});

export const getCategoriesWithParent = cache(() => {
  return prisma.category.findMany({
    where: { level: 0 },
    select: {
      id: true,
      name: true,
      slug: true,
      childCategories: {
        select: {
          id: true,
          name: true,
          slug: true
        }
      }
    }
  });
});
