import { z } from "zod";
import { payoutValidationSchema, updatePayoutValidationSchema } from "./schema";

export type PayoutPayload = z.infer<typeof payoutValidationSchema>;
export type UpdatePayoutPayload = z.infer<typeof updatePayoutValidationSchema>;
