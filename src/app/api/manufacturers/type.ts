import { z } from "zod";
import { manufacturerValidationSchema, updateManufacturerValidationSchema } from "./schema";

export type ManufacturerPayload = z.infer<typeof manufacturerValidationSchema>;
export type UpdateManufacturerPayload = z.infer<typeof updateManufacturerValidationSchema>;
