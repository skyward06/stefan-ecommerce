import { cache } from "react";
import prisma from "lib/prisma";

export const getPage = cache((slug: string) => {
  return prisma.page.findUnique({
    where: { slug },
    select: {
      id: true,
      title: true,
      slug: true,
      route: true,
      content: true,
      isPublished: true,
      seoTitle: true,
      metaKeywords: true,
      seoDescription: true
    }
  });
});

export const getPages = cache((page = 1, take = 10, query = "") => {
  return prisma.page.findMany({
    take,
    skip: (page - 1) * take,
    where: {
      ...(query && {
        title: {
          contains: query,
          mode: "insensitive"
        }
      })
    },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      route: true,
      slug: true,
      content: true,
      isPublished: true
    }
  });
});

export const getPagesCount = cache((query = "") => {
  return prisma.page.count({
    where: {
      ...(query && {
        title: {
          contains: query,
          mode: "insensitive"
        }
      })
    }
  });
});
