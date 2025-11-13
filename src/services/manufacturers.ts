import { cache } from "react";
import prisma from "lib/prisma";
import apiClient from "lib/api";
import Manufacturer from "models/Manufacturer.model";

interface getManufacturersOptions {
  page?: number;
  take?: number;
  query?: string;
}

export const getManufacturers = cache(
  ({ page = 1, take = 10, query }: getManufacturersOptions) => {
    return prisma.manufacturer.findMany({
      take,
      skip: (page - 1) * take,
      where: {
        ...(query && {
          name: {
            contains: query,
            mode: "insensitive"
          }
        })
      },
      orderBy: {
        createdAt: "desc"
      },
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
);

export const getManufacturersCount = cache((query?: string) => {
  return prisma.manufacturer.count({
    where: {
      ...(query && {
        name: {
          contains: query,
          mode: "insensitive"
        }
      })
    }
  });
});

export const getManufacturer = cache((id: string) => {
  return prisma.manufacturer.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      website: true,
      country: true
    }
  });
});

export function deleteManufacturer(id: string) {
  return apiClient.delete(`/manufacturers/${id}`);
}

type ManufacturerPayload = Omit<Manufacturer, "id">;

export function updateManufacturer(id: string, payload: Partial<ManufacturerPayload>) {
  return apiClient.patch(`/manufacturers/${id}`, payload);
}

export function createManufacturer(payload: ManufacturerPayload) {
  return apiClient.post(`/manufacturers`, payload);
}
