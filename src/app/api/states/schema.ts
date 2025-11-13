import { z } from "zod";
import { isObjectId } from "lib/validators";

export const stateValidationSchema = z.object({
  name: z.string().trim().nonempty("Name is required!"),
  countryId: z
    .string()
    .trim()
    .nonempty("State is required!")
    .refine(isObjectId, "Invalid state id")
});

export const updateStateValidationSchema = stateValidationSchema.partial();
