import { z } from "zod";
import { productValidationSchema, updateProductValidationSchema } from "./schema";

export type CreateProductPayload = z.infer<typeof productValidationSchema>;
export type UpdateProductPayload = z.infer<typeof updateProductValidationSchema>;
