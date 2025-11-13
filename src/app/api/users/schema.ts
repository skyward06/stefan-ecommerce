import { z } from "zod";
import { UserRole } from "@prisma/client";
import { isObjectId, sanitizeInput } from "lib/validators";

export const userValidationSchema = z.object({
  firstName: z
    .string({ required_error: "First Name is required!" })
    .min(4, "Minimum number of 4 characters")
    .transform(sanitizeInput),
  lastName: z
    .string({ required_error: "Last Name is required!" })
    .min(2, "Minimum number of 2 characters")
    .transform(sanitizeInput),
  email: z
    .string({ required_error: "Email is required!" })
    .email({ message: "Invalid email address" }),
  password: z
    .string({ required_error: "Password is required!" })
    .min(6, "Password must be at least 6 characters"),
  phone: z.string().transform(sanitizeInput).optional(),
  bio: z
    .string()
    .max(120, "Maximum 120 characters length")
    .transform(sanitizeInput)
    .optional(),
  role: z.nativeEnum(UserRole, { invalid_type_error: "Invalid User Role" }).optional(),
  image: z.string().url({ message: "Invalid image url" }).optional(),
  lastLogin: z.date().optional(),
  dateOfBirth: z.date().optional(),
  isVerified: z.boolean().optional(),
  emailVerified: z.date().optional()
});

export const userUpdateValidationSchema = userValidationSchema.partial();

export const profileUpdateValidationSchema = z.object({
  firstName: z.string().transform(sanitizeInput).optional(),
  lastName: z.string().transform(sanitizeInput).optional(),
  bio: z
    .string()
    .max(120, "Maximum 120 characters length")
    .transform(sanitizeInput)
    .optional(),
  phone: z.string().transform(sanitizeInput).optional(),
  image: z.string().url({ message: "Invalid image url" }).optional(),
  dateOfBirth: z
    .string()
    .nullable()
    .transform((date) => (date ? new Date(date) : null))
    .optional()
});

export const changePasswordValidationSchema = z.object({
  currentPassword: z
    .string({ required_error: "Current Password is required!" })
    .min(6, "Invalid current password!"),
  newPassword: z
    .string({ required_error: "New Password is required!" })
    .min(6, "New Password must be at least 6 characters")
});
