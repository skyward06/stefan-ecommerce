import { z } from "zod";
import { forgotPasswordSchema } from "./schema";

export type ForgotPasswordBody = z.infer<typeof forgotPasswordSchema>;
