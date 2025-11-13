import { z } from "zod";
import { registerUserSchema } from "./schema";

export type RegisterUserBody = z.infer<typeof registerUserSchema>;
