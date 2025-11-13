import { z } from "zod";
import { stateValidationSchema, updateStateValidationSchema } from "./schema";

export type StatePayload = z.infer<typeof stateValidationSchema>;
export type UpdateStatePayload = z.infer<typeof updateStateValidationSchema>;
