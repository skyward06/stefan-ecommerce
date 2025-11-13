import { z } from "zod";
import { orderValidationSchema, updateOrderValidationSchema } from "./schema";

export type CreateOrderPayload = z.infer<typeof orderValidationSchema>;
export type UpdateOrderPayload = z.infer<typeof updateOrderValidationSchema>;
