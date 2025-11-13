import { z } from "zod";
import { sanitizeInput } from "lib/validators";

export const resetPasswordSchema = z.object({
  token: z.string({ required_error: "Token is required!" }).transform(sanitizeInput),
  password: z
    .string({ required_error: "Password is required!" })
    .min(6, "Password minimum 6 characters length")
    .transform(sanitizeInput)
});
