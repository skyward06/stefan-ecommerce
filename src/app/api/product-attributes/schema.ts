import { z } from "zod";
import { sanitizeInput } from "lib/validators";

export const attributeValidationSchema = z.object({
  name: z
    .string({ required_error: "Name is required!" })
    .min(3, "Minimum 3 characters length")
    .transform(sanitizeInput),
  slug: z
    .string()
    .min(3, "Minimum 3 characters length")
    .optional()
    .transform((arg) => (arg ? sanitizeInput(arg) : arg)),
  values: z
    .array(z.string().nonempty("Invalid values!").transform(sanitizeInput), {
      required_error: "Values are required!"
    })
    .min(1, "At least 1 value is required!")
});

export const updateAttributeValidationSchema = z.object({
  name: z
    .string()
    .min(2, "Minimum 2 characters length")
    .optional()
    .transform((arg) => (arg ? sanitizeInput(arg) : arg))
});
