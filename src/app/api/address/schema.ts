import { z } from "zod";
import { isObjectId, sanitizeInput } from "lib/validators";

export const validationSchema = z.object({
  name: z
    .string({ required_error: "Name is required!" })
    .min(2, "Minimum number of 2 characters")
    .transform(sanitizeInput),
  stateId: z
    .string({ required_error: "State is required!" })
    .refine(isObjectId, "Invalid state id"),
  cityId: z
    .string({ required_error: "City is required!" })
    .refine(isObjectId, "Invalid city id"),
  countryId: z
    .string({ required_error: "Country is required!" })
    .refine(isObjectId, "Invalid country id"),
  phone: z.string({ required_error: "Phone is required!" }).transform(sanitizeInput),
  addressLine: z
    .string({ required_error: "Address Line is required!" })
    .transform(sanitizeInput)
});

export const updateValidationSchema = validationSchema.partial();
