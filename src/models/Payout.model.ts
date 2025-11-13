import { PayoutMethod, PayoutStatus } from "@prisma/client";

export interface Payout {
  id: string;
  amount: number;
  createdAt: Date;
  status: PayoutStatus;
  payoutMethod: PayoutMethod | null;
  message: string | null;
  transactionId: string | null;
  shop: {
    id: string;
    name: string;
    sellerBalance?: { availableBalance: number } | null;
  };
}
