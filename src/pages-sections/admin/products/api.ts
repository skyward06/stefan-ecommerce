import { cache } from "react";
import prisma from "lib/prisma";

export const getBrands = cache(() => {
  return prisma.brand.findMany({
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true }
  });
});

export const getCategories = cache(() => {
  return prisma.category.findMany({
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true }
  });
});

export const getAttributes = cache(() => {
  return prisma.productAttribute.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      slug: true,
      values: {
        select: {
          id: true,
          value: true
        }
      }
    }
  });
});

export const getProduct = cache((slug: string) => {
  return prisma.product.findUnique({
    where: { slug },
    select: {
      id: true,
      name: true,
      unit: true,
      slug: true,
      price: true,
      brandId: true,
      quantity: true,
      salePrice: true,
      images: true,
      categoryId: true,
      description: true,
      sku: true,
      isNew: true,
      isFeatured: true,
      flashDeals: true,
      isPublished: true,
      attributeIDs: true,
      manufacturerId: true,
      seoDescription: true,
      seoTitle: true,
      seoKeywords: true,
      attributeValues: {
        select: {
          id: true,
          attributeId: true
        }
      },
      variants: {
        select: {
          id: true,
          sku: true,
          name: true,
          price: true,
          quantity: true
        }
      }
    }
  });
});

export const getManufacturers = cache(() => {
  return prisma.manufacturer.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true }
  });
});
