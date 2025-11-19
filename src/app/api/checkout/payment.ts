import { PaymentMethod, PayoutStatus } from "@prisma/client";
import prisma from "lib/prisma";
import stripe from "lib/stripe";
import { APIError } from "lib/errors";
import { appConfig } from "utils/config";
import { OrderItem } from "./types";

interface PaymentProcessor {
  processPayment(paymentData: PaymentData): Promise<PaymentResult>;
  refundPayment(paymentId: string, amount?: number): Promise<RefundResult>;
  // createPayout(payoutData: PayoutData): Promise<PayoutResult>;
}

interface PaymentData {
  userId: string;
  customerEmail: string;
  order: any;
  items: OrderItem[];
  paymentMethod: PaymentMethod;
  shippingRate: { id: string; rate: number };
  shippingMethod: { id: string; name: string };
  metadata?: Record<string, any>;
}

interface PaymentResult {
  success: boolean;
  sessionUrl?: string;
  error?: string;
}

interface RefundResult {
  success: boolean;
  refundId?: string;
  amount: number;
  error?: string;
}

interface PayoutData {
  shopId: string;
  paymentId: string;
  amount: number;
  currency: string;
  payoutMethod: string;
}

interface PayoutResult {
  success: boolean;
  status: PayoutStatus;
  payoutId?: string;
  error?: string;
}

export class StripePaymentProcessor implements PaymentProcessor {
  async processPayment(paymentData: PaymentData): Promise<PaymentResult> {
    try {
      const {
        customerEmail,
        items,
        order,
        paymentMethod,
        userId,
        shippingRate,
        shippingMethod
      } = paymentData;

      await prisma.payment.create({
        data: {
          paymentMethod,
          status: "PENDING",
          orderId: order.id,
          amount: order.totalAmount
          // shopId: order.shopId,
          // platformFee: order.platformFee
        }
      });

      const lineItems = items.map((item) => ({
        quantity: item.quantity,
        price_data: {
          currency: "usd",
          unit_amount: item.price * 100,
          product_data: {
            name: item.product.name
            // images: [product.thumbnail]
          }
        }
      }));

      // Add shipping as a line item
      lineItems.push({
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: Math.round(shippingRate.rate * 100),
          product_data: {
            name: `${shippingMethod.name} Charge`
          }
        }
      });

      // const session = await stripe.checkout.sessions.create({
      //   mode: "payment",
      //   line_items: lineItems,
      //   customer_email: customerEmail,
      //   payment_method_types: ["card"],
      //   cancel_url: `${appConfig.domainUrl}/checkout`,
      //   success_url: `${appConfig.domainUrl}/order-confirmation?sessionId={CHECKOUT_SESSION_ID}`,
      //   metadata: {
      //     userId,
      //     orderId: order.id
      //     // orderIds: JSON.stringify()
      //   }
      // });

      return {
        success: true,
        // sessionUrl: session.url!
        sessionUrl: "session.url!"
      };
    } catch (error) {
      console.error("Stripe payment processing error:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Payment processing failed"
      };
    }
  }

  async refundPayment(paymentId: string, amount?: number): Promise<RefundResult> {
    try {
      const payment = await prisma.payment.findUnique({
        where: { id: paymentId, status: "PAID" },
        select: { transactionId: true, amount: true, orderId: true }
      });

      if (!payment) {
        throw new APIError("Payment not found", 404);
      }

      const transactionId = payment.transactionId;

      if (!transactionId) {
        throw new APIError("Transaction not found", 404);
      }

      const refundAmount = amount || payment.amount;

      // Create Stripe refund
      // const refund = await stripe.refunds.create({
      //   payment_intent: transactionId,
      //   amount: Math.round(refundAmount! * 100), // Convert to cents
      //   metadata: { paymentId, orderId: payment.orderId }
      // });

      // Update payment and order status
      await prisma.$transaction([
        prisma.payment.update({
          where: { id: paymentId },
          data: { status: "REFUNDED", transactionId }
        }),
        prisma.order.update({
          where: { id: payment.orderId },
          data: { status: "REFUNDED" }
        })
      ]);

      return {
        success: true,
        // refundId: refund.id,
        refundId: "refund.id",
        amount: refundAmount!
      };
    } catch (error) {
      console.error("Stripe refund error:", error);
      return {
        success: false,
        amount: 0,
        error: error instanceof Error ? error.message : "Refund failed"
      };
    }
  }

  // async createPayout(payoutData: PayoutData): Promise<PayoutResult> {
  //   try {
  //     const { shopId, paymentId, amount, payoutMethod } = payoutData;

  //     // Get shop's Stripe account
  //     const shop = await prisma.shop.findUnique({
  //       where: { id: shopId },
  //       select: { stripeUserId: true }
  //     });

  //     if (!shop?.stripeUserId) {
  //       throw new APIError("Shop payout method not configured", 400);
  //     }

  //     // Create Stripe transfer (payout)
  //     const transfer = await stripe.transfers.create({
  //       amount: Math.round(amount * 100), // Convert to cents
  //       currency: "usd",
  //       destination: shop.stripeUserId,
  //       metadata: { paymentId, shopId }
  //     });

  //     // Create payout record
  //     const payout = await prisma.payout.create({
  //       data: {
  //         paymentId,
  //         shopId,
  //         grossAmount: amount,
  //         platformFee: 0, // Already deducted during payment
  //         netAmount: amount,
  //         currency: "usd",
  //         payoutMethod: "STRIPE",
  //         status: "COMPLETED",
  //         transactionId: transfer.id,
  //         gatewayResponse: transfer as any,
  //         processedAt: new Date()
  //       }
  //     });

  //     return {
  //       success: true,
  //       payoutId: payout.id,
  //       status: "COMPLETED"
  //     };
  //   } catch (error) {
  //     console.error("Stripe payout error:", error);
  //     return {
  //       success: false,
  //       status: "FAILED",
  //       error: error instanceof Error ? error.message : "Payout failed"
  //     };
  //   }
  // }
}

// export class PayPalPaymentProcessor implements PaymentProcessor {
//   async processPayment(paymentData: PaymentData): Promise<PaymentResult> {
//     // Implement PayPal payment processing
//     // This would integrate with PayPal's API
//     throw new Error("PayPal integration not implemented yet");
//   }

//   async refundPayment(paymentId: string, amount?: number): Promise<RefundResult> {
//     // Implement PayPal refund
//     throw new Error("PayPal refund not implemented yet");
//   }

//   async createPayout(payoutData: PayoutData): Promise<PayoutResult> {
//     // Implement PayPal payout
//     throw new Error("PayPal payout not implemented yet");
//   }
// }

// export class CashOnDeliveryProcessor implements PaymentProcessor {
//   async processPayment(paymentData: PaymentData): Promise<PaymentResult> {
//     try {
//       const { amount, orderId, shopId, metadata } = paymentData;

//       // Create payment record for COD
//       const payment = await prisma.payment.create({
//         data: {
//           amount,
//           status: "CASH_ON_DELIVERY",
//           paymentMethod: "CASH_ON_DELIVERY",
//           orderId,
//           shopId,
//           metadata
//         }
//       });

//       // Create transaction record
//       await prisma.transaction.create({
//         data: {
//           paymentId: payment.id,
//           amount,
//           currency: "USD",
//           status: "PENDING",
//           paymentMethod: "CASH_ON_DELIVERY",
//           gatewayName: "cod",
//           metadata
//         }
//       });

//       return {
//         success: true,
//         status: "CASH_ON_DELIVERY",
//         gatewayResponse: { method: "cash_on_delivery" }
//       };
//     } catch (error) {
//       return {
//         success: false,
//         status: "FAILED",
//         error: error instanceof Error ? error.message : "COD payment failed"
//       };
//     }
//   }

//   async refundPayment(paymentId: string, amount?: number): Promise<RefundResult> {
//     // COD refunds are handled manually
//     return {
//       success: true,
//       amount: amount || 0
//     };
//   }

//   async createPayout(payoutData: PayoutData): Promise<PayoutResult> {
//     // COD payouts are handled manually
//     return {
//       success: true,
//       status: "COMPLETED"
//     };
//   }
// }

class CashOnDeliveryProcessor implements PaymentProcessor {
  async processPayment(paymentData: PaymentData): Promise<PaymentResult> {
    return {
      success: true
    };
  }

  async refundPayment(paymentId: string, amount?: number): Promise<RefundResult> {
    return {
      success: true,
      amount: amount || 0
    };
  }

  // async createPayout(payoutData: PayoutData): Promise<PayoutResult> {
  //   return {
  //     success: true,
  //     status: "COMPLETED"
  //   };
  // }
}

export class PaymentService {
  private processors: Map<PaymentMethod, PaymentProcessor> = new Map();

  constructor() {
    this.processors.set("STRIPE", new StripePaymentProcessor());
    this.processors.set("CASH_ON_DELIVERY", new CashOnDeliveryProcessor());
    // this.processors.set("PAYPAL", new PayPalPaymentProcessor());
  }

  async processPayment(paymentData: PaymentData) {
    const processor = this.processors.get(paymentData.paymentMethod);

    if (!processor) {
      throw new APIError(`Unsupported payment method: ${paymentData.paymentMethod}`, 400);
    }

    return processor.processPayment(paymentData);
  }

  async refundPayment(paymentId: string, amount?: number): Promise<RefundResult> {
    const payment = await prisma.payment.findUnique({
      where: { id: paymentId }
    });

    if (!payment) {
      throw new APIError("Payment not found", 404);
    }

    const processor = this.processors.get(payment.paymentMethod);
    if (!processor) {
      throw new APIError(`Unsupported payment method: ${payment.paymentMethod}`, 400);
    }

    return await processor.refundPayment(paymentId, amount);
  }

  // async createPayout(payoutData: PayoutData): Promise<PayoutResult> {
  //   const processor = this.processors.get(payoutData.payoutMethod as PaymentMethod);
  //   if (!processor) {
  //     throw new APIError(`Unsupported payout method: ${payoutData.payoutMethod}`, 400);
  //   }

  //   return await processor.createPayout(payoutData);
  // }

  // async calculateCommission(amount: number, shopId: string): Promise<number> {
  //   return amount * 0.05; // Default 5% commission

  //   // const commissionConfig = await prisma.commissionConfig.findFirst({
  //   //   where: {
  //   //     shopId,
  //   //     isActive: true,
  //   //     effectiveFrom: { lte: new Date() },
  //   //     OR: [{ effectiveTo: null }, { effectiveTo: { gte: new Date() } }]
  //   //   },
  //   //   orderBy: { effectiveFrom: "desc" }
  //   // });

  //   // if (!commissionConfig) {
  //   //   return amount * 0.05; // Default 5% commission
  //   // }

  //   // let commission = 0;
  //   // if (commissionConfig.commissionType === "PERCENTAGE") {
  //   //   commission = amount * (commissionConfig.commissionValue / 100);
  //   // } else {
  //   //   commission = commissionConfig.commissionValue;
  //   // }

  //   // // Apply min/max limits
  //   // if (commissionConfig.minAmount && amount < commissionConfig.minAmount) {
  //   //   commission = 0;
  //   // }

  //   // if (commissionConfig.maxAmount && commission > commissionConfig.maxAmount) {
  //   //   commission = commissionConfig.maxAmount;
  //   // }

  //   // return commission;
  // }
}
