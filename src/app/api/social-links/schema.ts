import { z } from "zod";

const optionalUrl = z
  .union([z.string().url("Invalid URL format"), z.literal("")])
  .optional();

export const socialLinksValidationSchema = z
  .object({
    twitter: optionalUrl,
    youtube: optionalUrl,
    facebook: optionalUrl,
    linkedin: optionalUrl,
    instagram: optionalUrl,
    appStore: optionalUrl,
    playStore: optionalUrl
  })
  .catchall(optionalUrl);
