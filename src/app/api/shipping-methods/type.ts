import { z } from "zod";
import {
  shippingMethodValidationSchema,
  updateShippingMethodValidationSchema
} from "./schema";

export type ShippingMethodPayload = z.infer<typeof shippingMethodValidationSchema>;

export type UpdateShippingMethodPayload = z.infer<
  typeof updateShippingMethodValidationSchema
>;
