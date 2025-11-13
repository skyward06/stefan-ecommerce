import prisma from "lib/prisma";

export function getCity(name: string, stateId: string) {
  return prisma.city.findFirst({
    where: { name, stateId },
    select: { id: true }
  });
}

export function getCityById(id: string) {
  return prisma.city.findUnique({
    where: { id },
    select: { id: true, name: true, stateId: true }
  });
}

export function getStateById(id: string) {
  return prisma.state.findUnique({
    where: { id },
    select: { id: true }
  });
}

export function getCities(stateIds?: string[]) {
  return prisma.city.findMany({
    where: { stateId: stateIds ? { in: stateIds } : undefined },
    select: { id: true, name: true, stateId: true }
  });
}

interface CreateCityParams {
  name: string;
  stateId: string;
}

export function createCity({ name, stateId }: CreateCityParams) {
  return prisma.city.create({ data: { name, stateId } });
}

interface UpdateCityParams {
  id: string;
  name?: string;
  stateId?: string;
}

export function updateCity({ id, name, stateId }: UpdateCityParams) {
  return prisma.city.update({
    where: { id },
    data: { name, stateId }
  });
}

export function deleteCity(id: string) {
  return prisma.city.delete({ where: { id } });
}
