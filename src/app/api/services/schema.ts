import { z } from "zod";
import { sanitizeInput } from "lib/validators";

export const serviceValidationSchema = z.object({
  icon: z.string().url({ message: "Invalid icon url" }).optional(),
  title: z
    .string({ required_error: "Title is required!" })
    .min(2, { message: "At least 2 characters required!" })
    .transform(sanitizeInput),
  description: z
    .string({ required_error: "Description is required!" })
    .min(2, { message: "At least 2 characters required!" })
    .transform(sanitizeInput)
});

export const updateServiceValidationSchema = serviceValidationSchema.partial();
