import prisma from "lib/prisma";

export function findManyAddress(userId: string) {
  return prisma.address.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" }
  });
}

export function findCountryById(id: string) {
  return prisma.country.findUnique({
    where: { id },
    select: { id: true }
  });
}

export function findStateByIdAndCountryId(id: string, countryId: string) {
  return prisma.state.findUnique({
    where: { id, countryId },
    select: { id: true }
  });
}

export function findCityByIdAndStateId(id: string, stateId: string) {
  return prisma.city.findUnique({
    where: { id, stateId },
    select: { id: true }
  });
}

interface FindOneAddressParams {
  id?: string;
  name?: string;
  userId: string;
}

export function findOneAddress({ name, userId, id }: FindOneAddressParams) {
  return prisma.address.findFirst({
    where: {
      userId,
      ...(id && { id }),
      ...(name && { name })
    }
  });
}

export function getCityBelongState(cityId: string) {
  return prisma.state.findFirst({
    where: {
      cities: {
        some: {
          id: cityId
        }
      }
    }
  });
}

interface CreateAddressParams {
  name: string;
  phone: string;
  userId: string;
  cityId: string;
  stateId: string;
  countryId: string;
  addressLine: string;
}

export function createAddress(data: CreateAddressParams) {
  return prisma.address.create({ data });
}

interface UpdateAddressParams {
  id: string;
  name?: string;
  phone?: string;
  cityId?: string;
  stateId?: string;
  countryId?: string;
  addressLine?: string;
}

export function updateAddress(data: UpdateAddressParams) {
  return prisma.address.update({
    where: { id: data.id },
    data: {
      name: data.name,
      phone: data.phone,
      cityId: data.cityId,
      stateId: data.stateId,
      countryId: data.countryId,
      addressLine: data.addressLine
    }
  });
}

export function deleteAddress(id: string) {
  return prisma.address.delete({ where: { id } });
}
