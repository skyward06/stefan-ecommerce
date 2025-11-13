import { z } from "zod";

export const validationSchema = z.object({
  offer: z.string().nonempty("Offer is required!"),
  title: z.string().nonempty("Title is required!"),
  description: z.string().nonempty("Description is required!"),
  image: z.string().nonempty("Image is required!"),
  link: z.string().nonempty("Link is required!"),
  linkText: z.string().nonempty("Link Text is required!")
});

export const validationSchemaTwo = validationSchema.omit({
  offer: true,
  linkText: true
});
