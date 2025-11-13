import { z } from "zod";
import { isObjectId } from "lib/validators";

export const shippingRateValidationSchema = z.object({
  rate: z
    .number({ message: "Shipping Rate is required!" })
    .min(0, "Shipping Rate must be greater than 0"),
  shippingMethodId: z
    .string({ message: "Shipping Method is required!" })
    .trim()
    .refine(isObjectId, (arg) => ({
      message: `Invalid shipping method id - ${arg}`
    })),
  shippingZoneId: z
    .string({ message: "Shipping Zone is required!" })
    .trim()
    .refine(isObjectId, (arg) => ({
      message: `Invalid shipping zone id - ${arg}`
    }))
    .optional()
});

export const updateShippingRateValidationSchema = shippingRateValidationSchema.partial();
