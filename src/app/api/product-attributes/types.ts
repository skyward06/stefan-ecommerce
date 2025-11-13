import { z } from "zod";
import { attributeValidationSchema, updateAttributeValidationSchema } from "./schema";

export type AttributePayload = z.infer<typeof attributeValidationSchema>;
export type UpdateAttributePayload = z.infer<typeof updateAttributeValidationSchema>;
