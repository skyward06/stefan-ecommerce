import { PayoutMethod, PayoutStatus } from "@prisma/client";
import prisma from "lib/prisma";

export function getShopByUserId(userId: string) {
  return prisma.shop.findUnique({
    where: { userId },
    select: { id: true }
  });
}

export function getShopById(shopId: string) {
  return prisma.shop.findUnique({
    where: { id: shopId },
    select: { id: true }
  });
}

export function getSellerBalanceByShopId(shopId: string) {
  return prisma.sellerBalance.findUnique({
    where: { shopId },
    select: { availableBalance: true, id: true }
  });
}

export function updateSellerBalanceById(id: string, amount: number) {
  return prisma.sellerBalance.update({
    where: { id },
    data: {
      availableBalance: { decrement: amount },
      withdrawBalance: { increment: amount }
    }
  });
}

export function getAllPayouts() {
  return prisma.payout.findMany({
    orderBy: { createdAt: "desc" }
  });
}

export function getPayoutById(payoutId: string) {
  return prisma.payout.findUnique({
    where: { id: payoutId },
    select: { id: true, shopId: true }
  });
}

interface UpdatePayoutParams {
  txnId?: string;
  requestAmount: number;
  payoutMethod: PayoutMethod;
  status: PayoutStatus;
}

export function updatePayout(payoutId: string, data: UpdatePayoutParams) {
  return prisma.payout.update({
    where: { id: payoutId },
    data: {
      status: data.status,
      transactionId: data.txnId,
      amount: data.requestAmount,
      payoutMethod: data.payoutMethod
    }
  });
}

interface CreatePayoutParams {
  amount: number;
  shopId: string;
  message?: string;
}

export function createPayout({ amount, shopId, message }: CreatePayoutParams) {
  return prisma.payout.create({
    data: {
      amount,
      shopId,
      message,
      payoutMethod: "CASH"
    }
  });
}
