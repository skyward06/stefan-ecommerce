import { z } from "zod";

export const socialLinksValidationSchema = z
  .object({
    twitter: z.string().url("Invalid URL format").optional(),
    youtube: z.string().url("Invalid URL format").optional(),
    facebook: z.string().url("Invalid URL format").optional(),
    linkedin: z.string().url("Invalid URL format").optional(),
    instagram: z.string().url("Invalid URL format").optional(),
    appStore: z.string().url("Invalid URL format").optional(),
    playStore: z.string().url("Invalid URL format").optional()
  })
  .catchall(z.string().url("Invalid URL format").optional());
