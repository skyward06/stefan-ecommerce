import { z } from "zod";
import { sanitizeInput } from "lib/validators";

export const manufacturerValidationSchema = z.object({
  name: z.string({ required_error: "Name is required!" }).transform(sanitizeInput),
  country: z.string({ required_error: "Country is required!" }).transform(sanitizeInput),
  email: z.string().email("Invalid email address!").optional(),
  website: z.string().url("Invalid website URL!").optional(),
  phone: z.string().transform(sanitizeInput).optional()
});

export const updateManufacturerValidationSchema = manufacturerValidationSchema.partial();
