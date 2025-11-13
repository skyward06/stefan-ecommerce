import { cache } from "react";
import apiClient from "lib/api";
import prisma from "lib/prisma";

export const getAttributesOrderByAsc = cache(() => {
  return prisma.productAttribute.findMany({
    orderBy: { name: "asc" },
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

export const getAttributes = cache((page = 1, take = 10) => {
  return prisma.productAttribute.findMany({
    take,
    skip: (page - 1) * take,
    orderBy: {
      createdAt: "desc"
    },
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

export const getAttributesCount = cache(() => {
  return prisma.productAttribute.count();
});

export const getAttributeBySlug = cache((slug: string) => {
  return prisma.productAttribute.findUnique({
    where: { slug },
    select: {
      id: true,
      name: true,
      slug: true,
      values: {
        select: {
          id: true,
          value: true,
          attributeId: true
        }
      }
    }
  });
});

interface AttributePayload {
  name: string;
  values: string[];
}

export function createAttribute(data: AttributePayload) {
  return apiClient.post("/product-attributes", data);
}

export function updateAttribute(name: string, slug: string) {
  return apiClient.patch(`/product-attributes/${slug}`, { name });
}

export function deleteAttribute(slug: string) {
  return apiClient.delete(`/product-attributes/${slug}`);
}

interface AttributeValuePayload {
  name: string;
  attributeId: string;
}

export function createAttributeValue(data: AttributeValuePayload) {
  return apiClient.post("/product-attribute-values", data);
}

export function deleteAttributeValue(id: string) {
  return apiClient.delete(`/product-attribute-values/${id}`);
}

export function updateAttributeValue(id: string, data: Partial<AttributeValuePayload>) {
  return apiClient.patch(`/product-attribute-values/${id}`, data);
}
