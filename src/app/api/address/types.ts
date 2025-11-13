import { z } from "zod";
import { validationSchema, updateValidationSchema } from "./schema";

export type CreatePayload = z.infer<typeof validationSchema>;
export type UpdatePayload = z.infer<typeof updateValidationSchema>;
