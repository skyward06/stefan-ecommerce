import { z } from "zod";
import { resetPasswordSchema } from "./schema";

export type ResetPasswordBody = z.infer<typeof resetPasswordSchema>;
