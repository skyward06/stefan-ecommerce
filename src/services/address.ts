import prisma from "lib/prisma";
import apiClient from "lib/api";

export function getAddresses(userId: string) {
  return prisma.address.findMany({
    orderBy: { createdAt: "desc" },
    where: { userId },
    select: {
      id: true,
      name: true,
      phone: true,
      addressLine: true,
      city: { select: { id: true, name: true } },
      state: { select: { id: true, name: true } },
      country: { select: { id: true, name: true } }
    }
  });
}

export function getAddress(id: string, userId: string) {
  return prisma.address.findFirst({
    where: { id, userId },
    select: {
      id: true,
      name: true,
      phone: true,
      addressLine: true,
      city: { select: { id: true, name: true } },
      state: { select: { id: true, name: true } },
      country: { select: { id: true, name: true } }
    }
  });
}

interface Payload {
  name: string;
  phone: string;
  stateId: string;
  countryId: string;
  addressLine: string;
}

export function createAddress(data: Payload) {
  return apiClient.post("/address", data);
}

export function updateAddress(id: string, data: Payload) {
  return apiClient.patch(`/address/${id}`, data);
}

export function deleteAddress(id: string) {
  return apiClient.delete(`/address/${id}`);
}
