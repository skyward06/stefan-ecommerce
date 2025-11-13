import { z } from "zod";
import { isObjectId, sanitizeInput } from "lib/validators";

export const collectionValidationSchema = z.object({
  name: z.string({ required_error: "Name is required!" }).transform(sanitizeInput),
  categories: z
    .array(z.string().refine(isObjectId, { message: "Invalid category ID" }), {
      required_error: "Category IDs are required!"
    })
    .min(1, "At least 1 category is required!")
});

export const updateCollectionValidationSchema = collectionValidationSchema.partial();
