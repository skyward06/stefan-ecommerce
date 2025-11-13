import { z } from "zod";
import { isObjectId, sanitizeInput } from "lib/validators";

const variantSchema = z.object({
  sku: z.string().transform(sanitizeInput).optional(),
  quantity: z
    .number({ required_error: "Quantity is required" })
    .positive("Quantity must be positive"),
  price: z
    .number({ required_error: "Price is required" })
    .positive("Price must be positive"),
  attributeIds: z
    .array(z.string().refine(isObjectId, { message: "Invalid attribute IDs" }), {
      required_error: "Attribute IDs are required"
    })
    .min(1, "At least 1 attribute required"),
  attributeValues: z
    .array(z.string().refine(isObjectId, { message: "Invalid attribute values IDs" }), {
      required_error: "Attribute values IDs are required"
    })
    .min(1, "At least 1 attribute value required")
});

export const createVariantValidationSchema = z.object({
  productId: z
    .string({ required_error: "Product id is required!" })
    .refine(isObjectId, { message: "Invalid product id" }),
  variants: z
    .array(variantSchema, { required_error: "Variants are required!" })
    .min(1, "At least 1 variant required")
    .max(20, "Variants must be less than 20")
});

export const updateVariantValidationSchema = z.object({
  quantity: z.number().positive("Quantity must be positive").optional(),
  price: z.number().positive("Price must be positive").optional(),
  sku: z.string().transform(sanitizeInput).optional()
});
