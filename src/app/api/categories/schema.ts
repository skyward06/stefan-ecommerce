import { z } from "zod";
import { isObjectId } from "lib/validators";

export const categoryValidationSchema = z.object({
  name: z
    .string({ required_error: "Name is required!" })
    .min(3, "Minimum 3 characters length")
    .transform((val) => val.trim()),
  level: z.number().gte(0, "Level must be positive").optional(),
  slug: z
    .string()
    .transform((val) => val.trim())
    .optional(),
  icon: z.string().url({ message: "Invalid icon url" }).optional(),
  image: z.string().url({ message: "Invalid image url" }).optional(),
  coverImage: z.string().url({ message: "Invalid cover image url" }).optional(),
  parentCategoryId: z
    .string()
    .refine(
      (arg) => (arg ? isObjectId(arg) : true),
      (arg) => ({ message: `Invalid parent category id: ${arg}` })
    )
    .optional(),
  isFeatured: z.boolean().optional(),
  isNew: z.boolean().optional()
});

export const categoryUpdateValidationSchema = categoryValidationSchema
  .extend({ name: z.string().optional() })
  .partial();
