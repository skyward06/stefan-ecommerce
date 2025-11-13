import { z } from "zod";
import { registerShopSchema, updateShopSchema } from "./schema";

export type RegisterShopBody = z.infer<typeof registerShopSchema>;
export type UpdateShopBody = z.infer<typeof updateShopSchema>;
