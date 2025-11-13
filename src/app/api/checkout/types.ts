import { z } from "zod";
import { checkoutValidationSchema, orderItem } from "./schema";

export type CheckoutPayload = z.infer<typeof checkoutValidationSchema>;

export type OrderItem = z.infer<typeof orderItem>;
