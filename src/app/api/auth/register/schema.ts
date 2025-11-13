import { z } from "zod";

export const registerUserSchema = z.object({
  firstName: z
    .string({ required_error: "First Name is required!" })
    .min(2, "First Name minimum 2 characters length"),
  lastName: z
    .string({ required_error: "Last Name is required!" })
    .min(2, "Last Name minimum 2 characters length"),
  email: z.string({ required_error: "Email is required!" }).email("Invalid Email Address"),
  password: z
    .string({ required_error: "Password is required!" })
    .min(6, "Password minimum 6 characters length")
});
