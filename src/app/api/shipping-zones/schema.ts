import { z } from "zod";
import { isObjectId } from "lib/validators";

export const shippingZoneValidationSchema = z.object({
  name: z.string({ message: "Name is required!" }).trim(),
  countryIds: z
    .array(
      z
        .string()
        .trim()
        .refine(isObjectId, (arg) => ({ message: `Invalid country id - ${arg}` })),
      {
        message: "At least one country is required!"
      }
    )
    .min(1, "At least one country is required!"),
  stateIds: z
    .array(
      z
        .string()
        .trim()
        .refine(isObjectId, (arg) => ({ message: `Invalid state id - ${arg}` }))
    )
    .optional(),
  cityIds: z
    .array(
      z
        .string()
        .trim()
        .refine(isObjectId, (arg) => ({ message: `Invalid city id - ${arg}` }))
    )
    .optional(),
  shippingMethodIds: z
    .array(
      z
        .string()
        .trim()
        .refine(isObjectId, (arg) => ({ message: `Invalid shipping method id - ${arg}` }))
    )
    .optional()
});

export const updateShippingZoneValidationSchema = shippingZoneValidationSchema.partial();
