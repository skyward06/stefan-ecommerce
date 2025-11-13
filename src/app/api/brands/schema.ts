import { z } from "zod";
import { isObjectId, sanitizeInput } from "lib/validators";

export const validationSchema = z.object({
  name: z
    .string({ required_error: "Name is required!" })
    .min(3, "Minimum 3 characters length")
    .transform(sanitizeInput),
  categoryId: z
    .string({ required_error: "Category id is required!" })
    .refine((value) => isObjectId(value), "Invalid category id"),
  logo: z.string().url({ message: "Invalid logo url" }).optional(),
  slug: z.string().transform(sanitizeInput).optional(),
  image: z.string().url({ message: "Invalid image url" }).optional(),
  isNew: z.boolean().optional(),
  isFeatured: z.boolean().optional()
});

export const updateValidationSchema = validationSchema
  .extend({ name: z.string().transform(sanitizeInput).optional() })
  .partial();
