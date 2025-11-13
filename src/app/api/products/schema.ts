import { z } from "zod";
import { isObjectId, isValidSlug, sanitizeInput } from "lib/validators";

const checkObjectId = (arg?: string) => (arg ? isObjectId(arg) : true);

export const productValidationSchema = z.object({
  name: z
    .string({ required_error: "Name is required!" })
    .min(4, "Minimum number of 4 characters")
    .transform(sanitizeInput),
  slug: z
    .string()
    .refine(isValidSlug, (arg) => ({
      message: `${arg} is not a valid slug`
    }))
    .optional(),

  images: z
    .array(z.string().url({ message: "Invalid image url" }))
    .optional()
    .default([]),
  description: z.string().transform(sanitizeInput).optional().default(""),
  quantity: z.number().optional().default(0),
  unit: z.string().transform(sanitizeInput).optional(),
  sku: z.string().transform(sanitizeInput).optional(),
  salePrice: z.number().optional().default(0),
  price: z.number().optional().default(0),

  shopId: z
    .string()
    .refine(checkObjectId, (arg) => ({
      message: `${arg} is not a valid shop id`
    }))
    .optional(),
  brand: z
    .string()
    .refine(checkObjectId, (arg) => ({
      message: `${arg} is not a valid brand id`
    }))
    .optional(),
  category: z
    .string()
    .refine(checkObjectId, (arg) => ({
      message: `${arg} is not a valid category id`
    }))
    .optional(),
  manufacturer: z
    .string()
    .refine(checkObjectId, (arg) => ({
      message: `${arg} is not a valid manufacturer id`
    }))
    .optional(),

  shortDescription: z.string().transform(sanitizeInput).optional(),
  seoDescription: z.string().transform(sanitizeInput).optional(),
  seoTitle: z.string().transform(sanitizeInput).optional(),
  seoKeywords: z.string().transform(sanitizeInput).optional(),
  isPublished: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
  flashDeals: z.boolean().optional(),
  isNew: z.boolean().optional()
});

export const updateProductValidationSchema = productValidationSchema
  .extend({
    name: z.string().transform(sanitizeInput).optional(),
    attributes: z
      .array(
        z.string().refine(checkObjectId, (arg) => ({
          message: `${arg} is not a valid MongoDB ObjectId`
        }))
      )
      .optional(),
    attributeValues: z
      .array(
        z.string().refine(checkObjectId, (arg) => ({
          message: `${arg} is not a valid MongoDB ObjectId`
        }))
      )
      .optional()
  })
  .partial();
