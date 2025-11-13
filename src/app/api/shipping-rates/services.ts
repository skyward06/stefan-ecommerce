import prisma from "lib/prisma";

export function getShippingRate(methodId: string, zoneId?: string) {
  return prisma.shippingRate.findFirst({
    where: {
      shippingMethodId: methodId,
      shippingZoneId: zoneId ? zoneId : null
    },
    select: {
      id: true
    }
  });
}

export function getShippingRateById(id: string) {
  return prisma.shippingRate.findUnique({
    where: { id },
    select: { id: true }
  });
}

export function getAllShippingRates() {
  return prisma.shippingRate.findMany({
    select: {
      id: true,
      rate: true,
      shippingZoneId: true,
      shippingMethodId: true
    }
  });
}

export function deleteShippingRate(id: string) {
  return prisma.shippingRate.delete({ where: { id } });
}

interface CreateShippingRateParams {
  rate: number;
  shippingMethodId: string;
  shippingZoneId?: string;
}

export function createShippingRate({
  rate,
  shippingZoneId,
  shippingMethodId
}: CreateShippingRateParams) {
  return prisma.shippingRate.create({
    data: {
      rate,
      shippingZoneId,
      shippingMethodId
    }
  });
}

interface UpdateShippingRateParams {
  id: string;
  rate?: number;
  shippingZoneId?: string;
  shippingMethodId?: string;
}

export function updateShippingRate({
  id,
  rate,
  shippingZoneId,
  shippingMethodId
}: UpdateShippingRateParams) {
  return prisma.shippingRate.update({
    where: { id },
    data: {
      rate,
      shippingZoneId,
      shippingMethodId
    }
  });
}
