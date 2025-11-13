import { cache } from "react";
import prisma from "lib/prisma";

export const getAllCountry = cache(async () => {
  return prisma.country.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true }
  });
});

export const getCountries = cache(async (page = 1, take = 10, query = "") => {
  return prisma.country.findMany({
    take,
    skip: (page - 1) * take,
    where: {
      ...(query && {
        OR: [
          { name: { contains: query, mode: "insensitive" } },
          { code: { contains: query, mode: "insensitive" } }
        ]
      })
    },
    orderBy: { name: "asc" },
    select: { id: true, name: true, code: true }
  });
});

export const getCountriesCount = cache(async (query = "") => {
  return prisma.country.count({
    where: {
      ...(query && {
        OR: [
          { name: { contains: query, mode: "insensitive" } },
          { code: { contains: query, mode: "insensitive" } }
        ]
      })
    }
  });
});

export const getAllState = cache(async () => {
  return prisma.state.findMany({
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      country: {
        select: {
          name: true,
          id: true
        }
      }
    }
  });
});

export const getStates = cache(async (page = 1, take = 10, query = "") => {
  return prisma.state.findMany({
    take,
    skip: (page - 1) * take,
    where: {
      ...(query && {
        OR: [
          {
            name: {
              contains: query,
              mode: "insensitive"
            }
          },
          {
            country: {
              name: {
                contains: query,
                mode: "insensitive"
              }
            }
          }
        ]
      })
    },
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      country: {
        select: {
          id: true,
          name: true
        }
      }
    }
  });
});

export const getStatesCount = cache(async (query = "") => {
  return prisma.state.count({
    where: {
      ...(query && {
        OR: [
          {
            name: {
              contains: query,
              mode: "insensitive"
            }
          },
          {
            country: {
              name: {
                contains: query,
                mode: "insensitive"
              }
            }
          }
        ]
      })
    }
  });
});

export const getCities = cache(async (page = 1, take = 10, query = "") => {
  return prisma.city.findMany({
    take,
    skip: (page - 1) * take,
    where: {
      ...(query && {
        OR: [
          {
            name: {
              contains: query,
              mode: "insensitive"
            }
          },
          {
            state: {
              name: {
                contains: query,
                mode: "insensitive"
              }
            }
          }
        ]
      })
    },
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      stateId: true,
      state: {
        select: {
          name: true,
          country: {
            select: {
              id: true,
              name: true
            }
          }
        }
      }
    }
  });
});

export const getCitiesCount = cache(async (query = "") => {
  return prisma.city.count({
    where: {
      ...(query && {
        OR: [
          {
            name: {
              contains: query,
              mode: "insensitive"
            }
          },
          {
            state: {
              name: {
                contains: query,
                mode: "insensitive"
              }
            }
          }
        ]
      })
    }
  });
});
