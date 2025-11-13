import { z } from "zod";
import { collectionValidationSchema, updateCollectionValidationSchema } from "./schema";

export type CollectionPayload = z.infer<typeof collectionValidationSchema>;
export type UpdateCollectionPayload = z.infer<typeof updateCollectionValidationSchema>;
