import { z } from "zod";
import { validationSchema } from "./schema";
import { updateValidationSchema } from "./schema";

export type BrandPayload = z.infer<typeof validationSchema>;
export type BrandUpdatePayload = z.infer<typeof updateValidationSchema>;
