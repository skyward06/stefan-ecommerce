import { z } from "zod";

const idNameObject = z.object({
  id: z.string().trim(),
  name: z.string().trim()
});

const idNameArray = z.array(idNameObject).optional();

export const validationSchema = z.object({
  name: z.string().trim().nonempty("Name is required!"),
  cities: idNameArray,
  states: idNameArray,
  countries: idNameArray,
  shippingMethods: idNameArray
});

export type FormValues = z.infer<typeof validationSchema>;
