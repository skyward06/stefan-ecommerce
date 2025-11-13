import { Prisma } from "@prisma/client";
import prisma from "lib/prisma";

export async function getAllServices() {
  return prisma.service.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      icon: true,
      title: true,
      description: true
    }
  });
}

export async function findServiceById(id: string, select?: Prisma.ServiceSelect) {
  return prisma.service.findUnique({ where: { id }, select });
}

export async function createService(data: Prisma.ServiceCreateInput) {
  return prisma.service.create({ data });
}

export async function updateService(id: string, data: Prisma.ServiceUpdateInput) {
  return prisma.service.update({ where: { id }, data });
}

export async function deleteService(id: string) {
  return prisma.service.delete({ where: { id } });
}
