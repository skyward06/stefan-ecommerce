import { Prisma } from "@prisma/client";
import prisma from "lib/prisma";
import { APIError } from "lib/errors";

export async function findBrandThrowError(id: string) {
  const brandExists = await prisma.brand.findUnique({
    where: { id },
    select: { id: true }
  });

  if (!brandExists) {
    throw new APIError("Brand doesn't exists", 404);
  }
}

export async function findCategoryThrowError(id: string) {
  const categoryExists = await prisma.category.findUnique({
    where: { id },
    select: { id: true }
  });

  if (!categoryExists) {
    throw new APIError("Category doesn't exists", 404);
  }
}

export async function findManufacturerThrowError(id: string) {
  const manufacturerExists = await prisma.manufacturer.findUnique({
    where: { id },
    select: { id: true }
  });

  if (!manufacturerExists) {
    throw new APIError("Manufacturer doesn't exists", 404);
  }
}

export async function findUniqueShop({
  where,
  select
}: {
  where: Prisma.ShopWhereUniqueInput;
  select?: Prisma.ShopSelect;
}) {
  return prisma.shop.findUnique({ where, select });
}

export async function findAdminShop() {
  return prisma.shop.findFirst({
    where: { isAdminShop: true },
    select: { id: true }
  });
}

export async function findManyProducts() {
  return prisma.product.findMany({
    where: { isPublished: true },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      slug: true,
      price: true,
      images: true,
      isPublished: true,
      quantity: true,
      isFeatured: true,
      isNew: true,
      flashDeals: true,
      salePrice: true,
      discount: true,
      description: true,
      shortDescription: true,
      seoTitle: true,
      seoDescription: true,
      rating: true,
      sku: true,
      unit: true
    }
  });
}

export async function findUniqueProduct({
  where,
  select
}: {
  where: Prisma.ProductWhereUniqueInput;
  select?: Prisma.ProductSelect;
}) {
  return prisma.product.findUnique({ where, select });
}

export async function createProduct(data: Prisma.ProductCreateInput) {
  return prisma.product.create({ data });
}

export async function updateProduct(slug: string, data: Prisma.ProductUpdateInput) {
  return prisma.product.update({ where: { slug }, data });
}

export async function deleteProduct(slug: string) {
  return prisma.product.delete({ where: { slug } });
}

export async function findManyAttributes(ids: string[]) {
  return prisma.productAttribute.findMany({
    where: { id: { in: ids } },
    select: { id: true }
  });
}

export async function findManyAttributeValues(ids: string[]) {
  return prisma.productAttributeValue.findMany({
    where: { id: { in: ids } },
    select: { id: true }
  });
}
