import { z } from "zod";

export const shippingMethodValidationSchema = z.object({
  name: z.string({ message: "Name is required!" }).trim(),
  rate: z
    .number({ message: "Shipping Rate is required!" })
    .min(1, "Shipping Rate must be greater than 0")
});

export const updateShippingMethodValidationSchema =
  shippingMethodValidationSchema.partial();
