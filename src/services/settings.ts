import { cache } from "react";
import prisma from "lib/prisma";
import apiClient from "lib/api";
import { parseJson } from "lib/helpers";
import { SETTINGS } from "utils/constants";
import { GeneralSetting } from "models/Setting.model";

export const getSetting = cache((name: string) => {
  return prisma.siteSetting.findUnique({
    where: { name },
    select: { id: true, name: true, value: true }
  });
});

export const getGeneralSetting = cache(async () => {
  const setting = await getSetting(SETTINGS.general);
  const values = parseJson<GeneralSetting>(setting?.value);
  return { ...values, id: setting?.id };
});

export function createSettings(data: { name: string; value: string }) {
  return apiClient.post("/site-settings", data);
}

export function updateSettings(id: string, data: { value: string }) {
  return apiClient.patch(`/site-settings/${id}`, data);
}
