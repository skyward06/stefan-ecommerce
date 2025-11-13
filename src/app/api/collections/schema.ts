import { z } from "zod";
import { isObjectId, sanitizeInput } from "lib/validators";

export const collectionValidationSchema = z.object({
  name: z.string({ required_error: "Name is required!" }).transform(sanitizeInput),
  products: z
    .array(
      z.string().refine(isObjectId, (arg) => ({ message: `Invalid product ID: ${arg}` }))
    )
    .min(1, "At least 1 product is required!")
});

export const updateCollectionValidationSchema = z.object({
  name: z
    .string({ required_error: "Name is required!" })
    .transform(sanitizeInput)
    .optional(),
  products: z
    .array(
      z
        .string()
        .refine(isObjectId, (arg) => ({ message: `Invalid product ID: ${arg}` }))
        .optional()
    )
    .optional()
});
