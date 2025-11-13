import { z } from "zod";

export const cartValidationSchema = z.object({
  productId: z.string().optional(),
  variantId: z.string().optional(),
  quantity: z
    .number({ required_error: "Quantity is required!" })
    .positive("Quantity must be positive!")
    .min(1, "Quantity must be at least 1!"),
  price: z
    .number({ required_error: "Price is required!" })
    .positive("Price must be positive!")
});

export const cartItemValidationSchema = z.object({
  quantity: z
    .number({ required_error: "Quantity is required!" })
    .positive("Quantity must be positive!")
    .min(1, "Quantity must be at least 1!")
});
