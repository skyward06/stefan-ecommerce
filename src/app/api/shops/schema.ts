import { z } from "zod";
import { sanitizeInput } from "lib/validators";

export const registerShopSchema = z.object({
  firstName: z
    .string({ required_error: "First Name is required!" })
    .min(2, "First Name minimum 2 characters length")
    .transform(sanitizeInput),
  lastName: z
    .string({ required_error: "Last Name is required!" })
    .min(2, "Last Name minimum 2 characters length")
    .transform(sanitizeInput),
  email: z
    .string({ required_error: "Email is required!" })
    .email("Invalid Email Address"),
  password: z
    .string({ required_error: "Password is required!" })
    .min(6, "Password minimum 6 characters length"),
  shopName: z
    .string({ required_error: "Shop Name is required!" })
    .refine((val) => val.trim() !== "", { message: "Shop Name cannot be empty" })
    .transform(sanitizeInput),
  shopAddress: z
    .string({ required_error: "Shop Address is required!" })
    .refine((val) => val.trim() !== "", { message: "Shop Address cannot be empty" })
    .transform(sanitizeInput),
  logo: z.string().url({ message: "Invalid logo url" }).optional(),
  phone: z
    .string()
    .refine((val) => val?.trim() !== "", { message: "Empty phone is not allowed" })
    .transform(sanitizeInput)
    .optional(),
  coverImage: z.string().url({ message: "Invalid cover image url" }).optional(),
  status: z
    .enum(["APPROVED", "REJECTED", "PENDING"], {
      invalid_type_error: "Invalid status type"
    })
    .optional()
});

export const updateShopSchema = z.object({
  name: z.string().transform(sanitizeInput).optional(),
  logo: z.string().url({ message: "Invalid logo url" }).optional(),
  address: z.string().transform(sanitizeInput).optional(),
  coverImage: z.string().url({ message: "Invalid cover image url" }).optional(),
  status: z
    .enum(["APPROVED", "REJECTED", "PENDING"], {
      invalid_type_error: "Invalid status type"
    })
    .optional(),
  phone: z.string().transform(sanitizeInput).optional(),
  twitterUrl: z.string().url("Invalid Twitter URL").optional(),
  youtubeUrl: z.string().url("Invalid YouTube URL").optional(),
  facebookUrl: z.string().url("Invalid Facebook URL").optional(),
  instagramUrl: z.string().url("Invalid Instagram URL").optional(),
  seoTitle: z.string().transform(sanitizeInput).optional(),
  seoDescription: z.string().transform(sanitizeInput).optional(),
  seoKeywords: z.string().transform(sanitizeInput).optional()
});
