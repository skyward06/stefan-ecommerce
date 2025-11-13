import { z } from "zod";
import { sanitizeInput } from "lib/validators";

export const payoutValidationSchema = z.object({
  amount: z.number().min(1, "Amount is required!"),
  message: z.string().trim().transform(sanitizeInput).optional()
});

export const updatePayoutValidationSchema = z.object({
  requestAmount: z.number().min(1, "Amount is required!"),
  payoutMethod: z.enum(["BANK_TRANSFER", "CASH"], {
    invalid_type_error: "Invalid payout method!"
  }),
  txnId: z.string().trim().optional()
});
