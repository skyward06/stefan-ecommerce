import prisma from "lib/prisma";

export async function getAllSocialLinks() {
  return prisma.socialLink.findMany({
    select: {
      id: true,
      url: true,
      name: true
    }
  });
}

export async function createSocialLink(name: string, url: string) {
  return prisma.socialLink.upsert({
    where: { name },
    update: { url },
    create: { name, url }
  });
}
