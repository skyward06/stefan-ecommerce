import { Prisma } from "@prisma/client";
import prisma from "lib/prisma";

export function findAllPages() {
  return prisma.page.findMany({
    select: {
      id: true,
      slug: true,
      title: true,
      content: true,
      isPublished: true
    }
  });
}

export function checkPageExists(slug: string) {
  return prisma.page.findUnique({
    where: { slug },
    select: { id: true }
  });
}

export function findOnePage(slug: string) {
  return prisma.page.findUnique({
    where: { slug },
    select: {
      id: true,
      slug: true,
      title: true,
      content: true,
      isPublished: true,
      seoTitle: true,
      metaKeywords: true,
      seoDescription: true,
      createdAt: true
    }
  });
}

export function createPage(data: Prisma.PageCreateInput) {
  return prisma.page.create({ data });
}

export function updatePage(slug: string, data: Prisma.PageUpdateInput) {
  return prisma.page.update({ where: { slug }, data });
}

export function deletePage(slug: string) {
  return prisma.page.delete({ where: { slug } });
}
