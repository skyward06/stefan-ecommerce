import { z } from "zod";
import { isObjectId } from "lib/validators";

export const cityValidationSchema = z.object({
  name: z.string().trim().nonempty("Name is required!"),
  stateId: z
    .string()
    .trim()
    .nonempty("State is required!")
    .refine(isObjectId, "Invalid state id")
});

export const updateCityValidationSchema = cityValidationSchema.partial();
