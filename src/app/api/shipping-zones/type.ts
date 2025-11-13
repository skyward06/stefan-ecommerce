import { z } from "zod";
import {
  shippingZoneValidationSchema,
  updateShippingZoneValidationSchema
} from "./schema";

export type ShippingZonePayload = z.infer<typeof shippingZoneValidationSchema>;

export type UpdateShippingZonePayload = z.infer<
  typeof updateShippingZoneValidationSchema
>;
