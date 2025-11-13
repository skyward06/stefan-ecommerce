import { z } from "zod";
import { socialLinksValidationSchema } from "./schema";

export type SocialLinksPayload = z.infer<typeof socialLinksValidationSchema>;
