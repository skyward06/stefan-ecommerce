import { z } from "zod";

export const countryValidationSchema = z.object({
  name: z.string().trim().nonempty("Name is required!"),
  code: z.string().trim().nonempty("Code is required!")
});

export const updateCountryValidationSchema = countryValidationSchema.partial();
