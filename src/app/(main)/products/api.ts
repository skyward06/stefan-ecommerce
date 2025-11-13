import { cache } from "react";

import prisma from "lib/prisma";
import { SearchParams } from "./types";

const SORT_OPTIONS = {
  LATEST: { createdAt: "desc" },
  LOW_TO_HIGH: { price: "asc" },
  HIGH_TO_LOW: { price: "desc" }
} as const;

export const getSearchProducts = cache(async (searchParams: SearchParams) => {
  const {
    brand,
    category,
    rating,
    sortBy,
    query,
    page,
    minPrice,
    maxPrice,
    view,
    ...rest
  } = searchParams;

  const take = 12;
  const currentPage = Math.max(1, parseInt(page ?? "1"));
  const skip = (currentPage - 1) * take;

  const filters: any[] = [];
  if (brand) filters.push({ brand: { slug: brand } });
  if (category) filters.push({ category: { slug: category } });
  if (rating) filters.push({ rating: { gte: Number(rating) } });
  if (query) filters.push({ name: { contains: query, mode: "insensitive" } });
  if (minPrice) filters.push({ price: { gte: Number(minPrice) } });
  if (maxPrice) filters.push({ price: { lte: Number(maxPrice) } });

  if (rest && Object.keys(rest).length > 0) {
    Object.entries(rest).forEach(([key, value]) => {
      if (value && key) {
        filters.push({
          attributeValues: {
            some: {
              attribute: { slug: key },
              value: {
                in: (value as string).split(",")
              }
            }
          }
        });
      }
    });
  }

  const whereCondition = {
    AND: [
      { isPublished: true },
      { OR: [{ shop: null }, { shop: { stripeUserId: { not: null } } }] },
      ...(filters.length ? [{ OR: filters }] : [])
    ]
  };

  const [products, productsCount] = await Promise.all([
    prisma.product.findMany({
      take,
      skip,
      where: whereCondition,
      orderBy: sortBy ? SORT_OPTIONS[sortBy] : undefined,
      select: {
        id: true,
        name: true,
        slug: true,
        price: true,
        rating: true,
        images: true,
        salePrice: true
      }
    }),
    prisma.product.count({ where: whereCondition })
  ]);

  return { take, products, productsCount };
});

export const getCategoryName = cache(async (slug: string) => {
  const category = await prisma.category.findUnique({
    where: { slug },
    select: { name: true }
  });

  return category?.name;
});

export const getBrandName = cache(async (slug: string) => {
  const category = await prisma.brand.findUnique({
    where: { slug },
    select: { name: true }
  });

  return category?.name;
});
