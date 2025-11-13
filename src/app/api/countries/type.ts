import { z } from "zod";
import { countryValidationSchema, updateCountryValidationSchema } from "./schema";

export type CountryPayload = z.infer<typeof countryValidationSchema>;
export type UpdateCountryPayload = z.infer<typeof updateCountryValidationSchema>;
