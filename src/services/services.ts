import { cache } from "react";
import prisma from "lib/prisma";
import apiClient from "lib/api";
import type Service from "models/Service.model";

export const getLatest4Services = cache(() => {
  return prisma.service.findMany({
    take: 4,
    orderBy: {
      createdAt: "desc"
    },
    select: {
      id: true,
      icon: true,
      title: true,
      description: true
    }
  });
});

interface getServicesOptions {
  page?: number;
  take?: number;
  query?: string;
}

export const getServices = cache(({ page = 1, take = 10, query }: getServicesOptions) => {
  return prisma.service.findMany({
    take,
    skip: (page - 1) * take,
    where: {
      ...(query && {
        title: {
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
      icon: true,
      title: true,
      description: true
    }
  });
});

export const getServicesCount = cache((query?: string) => {
  return prisma.service.count({
    where: {
      ...(query && {
        title: {
          contains: query,
          mode: "insensitive"
        }
      })
    }
  });
});

export const getServiceById = cache((id: string) => {
  return prisma.service.findUnique({
    where: { id },
    select: {
      id: true,
      icon: true,
      title: true,
      description: true
    }
  });
});

type Payload = Omit<Service, "id">;

export function createService(data: Payload) {
  return apiClient.post("/services", data);
}

export function updateService(id: string, data: Payload) {
  return apiClient.patch(`/services/${id}`, data);
}

export function deleteService(id: string) {
  return apiClient.delete(`/services/${id}`);
}
