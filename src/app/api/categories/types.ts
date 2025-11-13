import { z } from "zod";
import { categoryUpdateValidationSchema, categoryValidationSchema } from "./schema";

export type CategoryPayload = z.infer<typeof categoryValidationSchema>;
export type CategoryUpdatePayload = z.infer<typeof categoryUpdateValidationSchema>;

export interface Breadcrumb {
  id: string;
  name: string;
  slug: string;
  isCurrent: boolean;
}
