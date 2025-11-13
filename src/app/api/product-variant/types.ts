import { z } from "zod";
import { createVariantValidationSchema, updateVariantValidationSchema } from "./schema";

export type CreateVariantPayload = z.infer<typeof createVariantValidationSchema>;
export type UpdateVariantPayload = z.infer<typeof updateVariantValidationSchema>;
