import { cache } from "react";
import prisma from "lib/prisma";
import apiClient from "lib/api";

export const getSocialLinks = cache(() => {
  return prisma.socialLink.findMany({
    select: {
      id: true,
      url: true,
      name: true
    }
  });
});

interface Payload {
  twitter?: string;
  youtube?: string;
  facebook?: string;
  appStore?: string;
  instagram?: string;
  playStore?: string;
}

export function postSocialLink(payload: Payload) {
  return apiClient.post("/social-links", payload);
}

export function createSocialLinks(payload: Payload) {
  return apiClient.post("/social-links", payload);
}
