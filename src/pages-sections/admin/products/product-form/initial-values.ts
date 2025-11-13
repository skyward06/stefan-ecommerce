import { z } from "zod";
import { Product } from "./types";

const attrValuesReshape = (product: Product) => {
  return product.attributeValues.reduce(
    (acc, item) => {
      if (item.attributeId in acc) acc[item.attributeId].push(item.id);
      else acc[item.attributeId] = [item.id];
      return acc;
    },
    {} as Record<string, string[]>
  );
};

export const initialValues = (product?: Product) => ({
  id: product?.id || "",
  name: product?.name || "",
  unit: product?.unit || "",
  price: product?.price || 0,
  salePrice: product?.salePrice || 0,
  brand: product?.brandId || "",
  quantity: product?.quantity || 0,
  category: product?.categoryId || "",
  description: product?.description || "",
  isNew: product?.isNew || false,
  isFeatured: product?.isFeatured || false,
  isPublished: product?.isPublished || false,
  flashDeals: product?.flashDeals || false,
  variants: product?.variants || [],
  attributes: product?.attributeIDs || [],
  attributeValues: product ? attrValuesReshape(product) : {},
  sku: product?.sku || "",
  seoTitle: product?.seoTitle || "",
  seoDescription: product?.seoDescription || "",
  seoKeywords: product?.seoKeywords || "",
  manufacturer: product?.manufacturerId || "",
  images: product?.images || []
});

// FORM FIELDS VALIDATION SCHEMA FOR NEW PRODUCT CRATE
export const validationSchema = z.object({
  id: z.string().optional(),
  name: z
    .string()
    .min(3, "Must have at least 3 characters ")
    .nonempty("Name is required!"),
  description: z.string().optional(),
  unit: z.string().optional(),
  category: z.string().optional(),
  salePrice: z.number().optional(),
  price: z.number().optional(),
  quantity: z.number().optional(),
  attributes: z.array(z.string().optional()).optional(),
  attributeValues: z.record(
    z.string(),
    z.array(z.string()).min(1, "At least 1 value required")
  ),
  images: z.array(z.string()).optional(),
  brand: z.string().optional(),
  sku: z.string().optional(),
  seoTitle: z.string().optional(),
  manufacturer: z.string().optional(),
  seoDescription: z.string().optional(),
  seoKeywords: z.string().optional(),
  isNew: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
  isPublished: z.boolean().optional(),
  flashDeals: z.boolean().optional(),
  variants: z
    .array(
      z.object({
        id: z.string().optional(),
        sku: z.string().optional(),
        name: z.string().nonempty("Variant name is Required"),
        quantity: z.number().min(1, "Variant qty is required!"),
        price: z.number().min(1, "Variant price is required!")
      })
    )
    .optional()
});

export type InitialValues = z.infer<typeof validationSchema>;
