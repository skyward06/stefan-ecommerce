import { z } from "zod";
import { isObjectId, sanitizeInput } from "lib/validators";

export const attributeValuesValidationSchema = z.object({
  name: z.string({ required_error: "Name is required!" }).transform(sanitizeInput),
  attributeId: z
    .string({ required_error: "Attribute Id is required!" })
    .refine(isObjectId, { message: "Attribute ID must be a valid MongoDB ObjectId" })
});

export const updateAttributeValuesValidationSchema =
  attributeValuesValidationSchema.partial();
