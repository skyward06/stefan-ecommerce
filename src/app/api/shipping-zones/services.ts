import prisma from "lib/prisma";

export function getShippingZoneByName(name: string) {
  return prisma.shippingZone.findFirst({
    where: { name },
    select: { id: true }
  });
}

export function getCitiesByIds(ids: string[]) {
  return prisma.city.findMany({
    where: { id: { in: ids } },
    select: { id: true, name: true, stateId: true }
  });
}

export function getStatesByIds(ids: string[]) {
  return prisma.state.findMany({
    where: { id: { in: ids } },
    select: { id: true, name: true, countryId: true }
  });
}

export function getCountriesByIds(ids: string[]) {
  return prisma.country.findMany({
    where: { id: { in: ids } },
    select: { id: true, name: true }
  });
}

export function getShippingMethodsByIds(ids: string[]) {
  return prisma.shippingMethod.findMany({
    where: { id: { in: ids } },
    select: { id: true, name: true }
  });
}

export function getShippingZoneById(id: string) {
  return prisma.shippingZone.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      stateIds: true,
      countryIds: true
    }
  });
}

export function getAllShippingZones() {
  return prisma.shippingZone.findMany({
    select: { id: true, name: true }
  });
}

export function deleteShippingZone(id: string) {
  return prisma.shippingZone.delete({ where: { id } });
}

interface CreateShippingZoneParams {
  name: string;
  stateIds: string[];
  cityIds: string[];
  countryIds: string[];
  shippingMethodIds: string[];
}

export function createShippingZone({
  name,
  cityIds,
  stateIds,
  countryIds,
  shippingMethodIds
}: CreateShippingZoneParams) {
  return prisma.shippingZone.create({
    data: {
      name,
      stateIds,
      cityIds,
      countryIds,
      shippingMethodIds
    }
  });
}

interface UpdateShippingZoneParams {
  id: string;
  name?: string;
  stateIds?: string[];
  cityIds?: string[];
  countryIds?: string[];
  shippingMethodIds?: string[];
}

export function updateShippingZone({
  id,
  name,
  cityIds,
  stateIds,
  countryIds,
  shippingMethodIds
}: UpdateShippingZoneParams) {
  return prisma.shippingZone.update({
    where: { id },
    data: {
      name,
      stateIds,
      cityIds,
      countryIds,
      shippingMethodIds
    }
  });
}
