import { z } from "zod";
import { cartValidationSchema, cartItemValidationSchema } from "./schema";

export type CartPayload = z.infer<typeof cartValidationSchema>;
export type CartItemPayload = z.infer<typeof cartItemValidationSchema>;
