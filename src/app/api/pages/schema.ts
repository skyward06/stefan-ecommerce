import { z } from "zod";
import { sanitizeInput } from "lib/validators";

export const validationSchema = z.object({
  title: z
    .string({ required_error: "Title is required!" })
    .min(2, "Minimum number of 2 characters")
    .transform(sanitizeInput),
  route: z
    .string({ required_error: "Route is required!" })
    .min(2, "Minimum number of 2 characters")
    .transform(sanitizeInput),
  content: z.string().transform(sanitizeInput).optional(),
  seoTitle: z.string().transform(sanitizeInput).optional(),
  seoDescription: z.string().transform(sanitizeInput).optional(),
  metaKeywords: z.string().transform(sanitizeInput).optional(),
  isPublished: z.boolean().optional()
});

export const updateValidationSchema = validationSchema.partial();
