import prisma from "lib/prisma";

export function getState(name: string, countryId: string) {
  return prisma.state.findFirst({
    where: { name, countryId },
    select: { id: true }
  });
}

export function getStateById(id: string) {
  return prisma.state.findUnique({
    where: { id },
    select: { id: true, countryId: true, name: true }
  });
}

export function getCountryById(id: string) {
  return prisma.country.findUnique({
    where: { id },
    select: { id: true }
  });
}

export function getStates(countryIds?: string[]) {
  return prisma.state.findMany({
    where: { countryId: countryIds ? { in: countryIds } : undefined },
    select: { id: true, name: true, countryId: true }
  });
}

export function deleteState(id: string) {
  return prisma.state.delete({ where: { id } });
}

interface CreateStateParams {
  name: string;
  countryId: string;
}

export function createState({ name, countryId }: CreateStateParams) {
  return prisma.state.create({
    data: { name, countryId }
  });
}

interface UpdateStateParams {
  id: string;
  name?: string;
  countryId?: string;
}

export function updateState({ id, name, countryId }: UpdateStateParams) {
  return prisma.state.update({
    where: { id },
    data: { name, countryId }
  });
}
