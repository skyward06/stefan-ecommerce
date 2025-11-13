import { Prisma } from "@prisma/client";
import prisma from "lib/prisma";

export async function findAttributeById(id: string) {
  return prisma.productAttribute.findUnique({
    where: { id },
    select: { id: true }
  });
}

export async function getAllAttributeValues() {
  return prisma.productAttributeValue.findMany({
    select: { id: true, value: true, attributeId: true }
  });
}

export async function findAttributeValueByName(name: string) {
  return prisma.productAttributeValue.findUnique({
    where: { value: name },
    select: { id: true }
  });
}

export async function findAttributeValueById(
  id: string,
  select?: Prisma.ProductAttributeValueSelect
) {
  return prisma.productAttributeValue.findUnique({ select, where: { id } });
}

export async function createAttributeValue(data: Prisma.ProductAttributeValueCreateInput) {
  return prisma.productAttributeValue.create({ data });
}

export async function updateAttributeValue(
  id: string,
  data: Prisma.ProductAttributeValueUpdateInput
) {
  return prisma.productAttributeValue.update({ where: { id }, data });
}

export async function deleteAttributeValue(id: string) {
  return prisma.productAttributeValue.delete({ where: { id } });
}
