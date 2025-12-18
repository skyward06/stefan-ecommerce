import { cache } from "react";
import prisma from "lib/prisma";
import apiClient from "lib/api";

interface getUsersOptions {
  page?: number;
  take?: number;
  query?: string;
  currentUserId?: string;
}

interface Payload {
  firstName: string;
  lastName: string;
  email: string;
  role?: "ADMIN" | "SELLER" | "CUSTOMER";
  phone?: string;
  bio?: string;
  dateOfBirth?: Date;
  image?: string;
}

export const getUsers = cache(
  ({ page = 1, take = 10, query, currentUserId }: getUsersOptions) => {
    return prisma.user.findMany({
      take,
      skip: (page - 1) * take,
      where: {
        ...(currentUserId && {
          id: { not: currentUserId }
        }),
        ...(query && {
          OR: [
            {
              firstName: {
                contains: query,
                mode: "insensitive"
              }
            },
            {
              lastName: {
                contains: query,
                mode: "insensitive"
              }
            },
            {
              email: {
                contains: query,
                mode: "insensitive"
              }
            }
          ]
        })
      },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        role: true,
        email: true,
        image: true,
        lastName: true,
        firstName: true,
        isVerified: true
      }
    });
  }
);

export const getUsersCount = cache((query?: string, currentUserId?: string) => {
  return prisma.user.count({
    where: {
      ...(currentUserId && {
        id: { not: currentUserId }
      }),
      ...(query && {
        OR: [
          {
            firstName: {
              contains: query,
              mode: "insensitive"
            }
          },
          {
            lastName: {
              contains: query,
              mode: "insensitive"
            }
          },
          {
            email: {
              contains: query,
              mode: "insensitive"
            }
          }
        ]
      })
    }
  });
});

export const getUser = cache((id: string) => {
  return prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      bio: true,
      role: true,
      phone: true,
      email: true,
      image: true,
      lastName: true,
      firstName: true,
      isVerified: true,
      dateOfBirth: true
    }
  });
});

export const getUserOrderHistory = cache((userId: string) => {
  return prisma.$transaction([
    prisma.order.count({
      where: {
        userId
      }
    }),
    prisma.order.count({
      where: {
        userId,
        status: "CANCELLED"
      }
    }),
    prisma.order.count({
      where: {
        userId,
        status: {
          in: ["COMPLETE", "PENDING"]
        }
      }
    })
  ]);
});

export function updateUser(slug: string, data: Payload) {
  return apiClient.patch(`/users/${slug}`, data);
}

export function deleteUser(id: string) {
  return apiClient.delete(`/users/${id}`);
}
