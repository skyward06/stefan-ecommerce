import { z } from "zod";
import { isObjectId, sanitizeInput } from "lib/validators";

export const reviewValidationSchema = z.object({
  rating: z
    .number({ required_error: "Rating is required!" })
    .positive("Rating must be positive number")
    .max(5, "Maximum number is 5"),
  comment: z
    .string({ required_error: "Comment is required!" })
    .min(1, "At least 1 character is required")
    .transform(sanitizeInput),
  productId: z
    .string({ required_error: "Product ID is required!" })
    .refine(isObjectId, "Product ID must be a valid ObjectId")
});
