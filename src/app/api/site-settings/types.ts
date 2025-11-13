import { z } from "zod";
import { settingsValidationSchema, updateSettingsValidationSchema } from "./schema";

export type SettingPayload = z.infer<typeof settingsValidationSchema>;
export type UpdateSettingPayload = z.infer<typeof updateSettingsValidationSchema>;
