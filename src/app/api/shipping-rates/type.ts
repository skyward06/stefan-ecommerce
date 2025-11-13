import { z } from "zod";
import {
  shippingRateValidationSchema,
  updateShippingRateValidationSchema
} from "./schema";

export type ShippingRatePayload = z.infer<typeof shippingRateValidationSchema>;

export type UpdateShippingRatePayload = z.infer<
  typeof updateShippingRateValidationSchema
>;
