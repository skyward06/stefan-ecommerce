import prisma from "lib/prisma";

export function getShippingMethodByName(name: string) {
  return prisma.shippingMethod.findFirst({
    where: { name },
    select: { id: true }
  });
}

export function getShippingMethodById(id: string) {
  return prisma.shippingMethod.findUnique({
    where: { id },
    select: { id: true }
  });
}

export function getAddressById(id: string) {
  return prisma.address.findUnique({
    where: { id },
    select: {
      id: true,
      cityId: true,
      stateId: true,
      countryId: true
    }
  });
}

export function getAllShippingMethods() {
  return prisma.shippingMethod.findMany({
    select: { id: true, name: true }
  });
}

export function getShippingZoneByCity(cityId: string) {
  return prisma.shippingZone.findFirst({
    where: {
      // OR: [
      //   { cityIds: { has: address.cityId } },
      //   { stateIds: { has: address.stateId } },
      //   { countryIds: { has: address.countryId } }
      // ]
      cityIds: { has: cityId }
    },
    select: {
      id: true,
      name: true,
      shippingMethods: {
        select: {
          id: true,
          name: true,
          shippingRates: {
            select: {
              id: true,
              rate: true,
              shippingZoneId: true,
              shippingMethodId: true
            }
          }
        }
      }
    }
  });
}

export function deleteShippingMethod(id: string) {
  return prisma.shippingMethod.delete({ where: { id } });
}

export function createShippingMethod(name: string, rate: number) {
  return prisma.shippingMethod.create({
    data: {
      name,
      shippingRates: {
        create: {
          rate,
          shippingZoneId: null
        }
      }
    }
  });
}

export function updateShippingMethod(id: string, name?: string) {
  return prisma.shippingMethod.update({
    where: { id },
    data: { name }
  });
}

export function updateShippingRate(id: string, rate: number) {
  return prisma.shippingRate.update({
    where: { id },
    data: { rate }
  });
}

export function findShippingRate(shippingMethodId: string) {
  return prisma.shippingRate.findFirst({
    where: { shippingMethodId, shippingZoneId: null },
    select: { id: true }
  });
}
