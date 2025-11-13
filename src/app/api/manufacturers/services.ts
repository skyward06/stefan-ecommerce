import { Prisma } from "@prisma/client";
import prisma from "lib/prisma";

export function getManyManufacturers() {
  return prisma.manufacturer.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      country: true,
      website: true
    }
  });
}

export function findManufacturerByEmail(where: Prisma.ManufacturerWhereInput) {
  return prisma.manufacturer.findFirst({
    where,
    select: { id: true }
  });
}

export function findManufacturerById(id: string, select: Prisma.ManufacturerSelect) {
  return prisma.manufacturer.findUnique({
    where: { id },
    select
  });
}

export function deleteManufacturer(id: string) {
  return prisma.manufacturer.delete({ where: { id } });
}

export function createManufacturer(data: Prisma.ManufacturerCreateInput) {
  return prisma.manufacturer.create({ data });
}

export function updateManufacturer(id: string, data: Prisma.ManufacturerUpdateInput) {
  return prisma.manufacturer.update({
    where: { id },
    data
  });
}
