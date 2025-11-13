import { z } from "zod";
import { attributeValuesValidationSchema, updateAttributeValuesValidationSchema } from "./schema";

export type AttributeValuesPayload = z.infer<typeof attributeValuesValidationSchema>;
export type UpdateAttributeValuesPayload = z.infer<typeof updateAttributeValuesValidationSchema>;
