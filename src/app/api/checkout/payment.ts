import { PaymentMethod, PayoutStatus } from "@prisma/client";
import prisma from "lib/prisma";
import stripe from "lib/stripe";
import { APIError } from "lib/errors";
import { appConfig } from "utils/config";
import { createTXCPayment, getTXCPaymentUrl } from "lib/txc-gateway";
import { OrderItem } from "./types";

interface PaymentProcessor {
  processPayment(paymentData: PaymentData): Promise<PaymentResult>;
  refundPayment(paymentId: string, amount?: number): Promise<RefundResult>;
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

      return {
        success: true,
        // sessionUrl: session.url!
        sessionUrl: "session.url!"
      };
    } catch (error) {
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
}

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

/**
 * TXC Crypto Payment Processor
 * Integrates with the TXC Payment Gateway for cryptocurrency payments
 */
class TXCCryptoPaymentProcessor implements PaymentProcessor {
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

      // Calculate total amount in cents
      const itemsTotal = items.reduce(
        (acc, item) => acc + item.price * item.quantity * 100,
        0
      );
      const shippingTotal = Math.round(shippingRate.rate * 100);
      const totalAmountCents = Math.round(itemsTotal + shippingTotal);

      // Create payment record in our database first
      await prisma.payment.create({
        data: {
          paymentMethod,
          status: "PENDING",
          orderId: order.id,
          amount: order.totalAmount
        }
      });

      // Create payment in TXC Gateway
      const txcPayment = await createTXCPayment({
        externalId: order.id, // Link to our order
        amount: totalAmountCents, // Amount in cents
        fiatCurrency: "USD",
        network: "TXC", // Default to TXC network
        currency: "TXC", // Default to TXC currency
        customerEmail: customerEmail,
        successUrl: `${appConfig.domainUrl}/order-confirmation?paymentId={PAYMENT_ID}&orderId=${order.id}`,
        cancelUrl: `${appConfig.domainUrl}/checkout`,
        metadata: {
          userId,
          orderId: order.id,
          items: items.map((item) => ({
            name: item.product.name,
            quantity: item.quantity,
            price: item.price
          })),
          shipping: {
            method: shippingMethod.name,
            rate: shippingRate.rate
          }
        },
        expirationMinutes: 30
      });

      // Update payment with gateway transaction ID
      await prisma.payment.update({
        where: { orderId: order.id },
        data: {
          transactionId: txcPayment.id,
          gatewayResponse: txcPayment as any,
          metadata: {
            paymentAddress: txcPayment.paymentAddress,
            network: txcPayment.network,
            currency: txcPayment.currency,
            expiresAt: txcPayment.expiresAt
          }
        }
      });

      // Get the payment page URL
      const sessionUrl = getTXCPaymentUrl(txcPayment.id);

      return {
        success: true,
        sessionUrl
      };
    } catch (error) {
      console.error("TXC payment processing error:", error);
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

      // For crypto payments, refunds need to be handled manually
      // or through a separate refund mechanism in the gateway
      // For now, we just update the status
      await prisma.$transaction([
        prisma.payment.update({
          where: { id: paymentId },
          data: { status: "REFUNDED" }
        }),
        prisma.order.update({
          where: { id: payment.orderId },
          data: { status: "REFUNDED" }
        })
      ]);

      return {
        success: true,
        refundId: `manual-refund-${paymentId}`,
        amount: amount || payment.amount || 0
      };
    } catch (error) {
      return {
        success: false,
        amount: 0,
        error: error instanceof Error ? error.message : "Refund failed"
      };
    }
  }
}

export class PaymentService {
  private processors: Map<PaymentMethod, PaymentProcessor> = new Map();

  constructor() {
    this.processors.set("STRIPE", new StripePaymentProcessor());
    this.processors.set("CASH_ON_DELIVERY", new CashOnDeliveryProcessor());
    this.processors.set("TXC_CRYPTO", new TXCCryptoPaymentProcessor());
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
}
