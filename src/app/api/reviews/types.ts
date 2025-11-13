import { z } from "zod";
import { reviewValidationSchema } from "./schema";

export type ReviewPayload = z.infer<typeof reviewValidationSchema>;
