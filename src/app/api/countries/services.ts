import prisma from "lib/prisma";

export function getCountryByName(name: string) {
  return prisma.country.findUnique({
    where: { name },
    select: { id: true }
  });
}

export function getCountryById(id: string) {
  return prisma.country.findUnique({
    where: { id },
    select: { id: true }
  });
}

export function getCountries() {
  return prisma.country.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true, code: true }
  });
}

export function deleteCountry(id: string) {
  return prisma.country.delete({ where: { id } });
}

interface CreateCountryParams {
  name: string;
  code: string;
}

export function createCountry({ name, code }: CreateCountryParams) {
  return prisma.country.create({ data: { name, code } });
}

interface UpdateCountryParams {
  id: string;
  name?: string;
  code?: string;
}

export function updateCountry({ id, name, code }: UpdateCountryParams) {
  return prisma.country.update({
    where: { id },
    data: { name, code }
  });
}
