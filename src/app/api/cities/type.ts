import { z } from "zod";
import { cityValidationSchema, updateCityValidationSchema } from "./schema";

export type CityPayload = z.infer<typeof cityValidationSchema>;
export type UpdateCityPayload = z.infer<typeof updateCityValidationSchema>;
