import { z } from "zod";
import {
  userValidationSchema,
  userUpdateValidationSchema,
  profileUpdateValidationSchema,
  changePasswordValidationSchema
} from "./schema";

export type CreateUserPayload = z.infer<typeof userValidationSchema>;

export type UpdateUserPayload = z.infer<typeof userUpdateValidationSchema>;

export type UpdateProfilePayload = z.infer<typeof profileUpdateValidationSchema>;

export type ChangePasswordPayload = z.infer<typeof changePasswordValidationSchema>;
