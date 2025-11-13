import { z } from "zod";
import { serviceValidationSchema, updateServiceValidationSchema } from "./schema";

export type ServicePayload = z.infer<typeof serviceValidationSchema>;
export type UpdateServicePayload = z.infer<typeof updateServiceValidationSchema>;
