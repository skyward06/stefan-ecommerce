import prisma from "lib/prisma";

export function getAllSettings() {
  return prisma.siteSetting.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      value: true
    }
  });
}

export function findSettingByName(name: string) {
  return prisma.siteSetting.findFirst({
    where: { name },
    select: {
      id: true,
      name: true,
      value: true
    }
  });
}

export function findSettingById(id: string) {
  return prisma.siteSetting.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      value: true
    }
  });
}

export function createSetting(name: string, value: string) {
  return prisma.siteSetting.create({
    data: {
      name,
      value
    },
    select: {
      id: true,
      name: true,
      value: true
    }
  });
}

export function updateSetting(id: string, value: string) {
  return prisma.siteSetting.update({
    where: { id },
    data: { value }
  });
}

export function deleteSetting(id: string) {
  return prisma.siteSetting.delete({
    where: { id }
  });
}
