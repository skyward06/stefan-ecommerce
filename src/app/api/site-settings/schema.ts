import { z } from "zod";
import { sanitizeInput } from "lib/validators";

export const settingsValidationSchema = z.object({
  name: z.string({ required_error: "Name is required!" }).transform(sanitizeInput),
  value: z.string({ required_error: "Value is required!" })
});

export const updateSettingsValidationSchema = z.object({
  value: z.string({ required_error: "Value is required!" })
});
