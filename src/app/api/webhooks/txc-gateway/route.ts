/**
 * TXC Payment Gateway Webhook Handler
 * Handles payment status updates from the TXC Payment Gateway
 */

import { NextRequest } from "next/server";
import prisma from "lib/prisma";
import { PaymentMethod } from "@prisma/client";
import {
  verifyTXCWebhookSignature,
  PaymentStatus as TxcPaymentStatus,
  PaymentNetwork as TxcPaymentNetwork
} from "lib/txc-gateway";

// Webhook event types from TXC Payment Gateway
type WebhookEvent =
  | "payment.pending"
  | "payment.detected"
  | "payment.confirming"
  | "payment.completed"
  | "payment.underpaid"
  | "payment.expired"
  | "payment.failed";

// Payment data included in webhook
interface WebhookPaymentData {
  paymentId: string;
  externalId: string | null;
  status: TxcPaymentStatus;
  amountRequested: string;
  amountPaid: string;
  currency: string;
  network: TxcPaymentNetwork;
  paymentAddress: string;
}

// Complete webhook payload (request body)
interface WebhookPayload {
  event: WebhookEvent;
  data: WebhookPaymentData;
  timestamp: number; // Unix timestamp in milliseconds
}

/**
 * Map TXC Payment Gateway status to our PaymentStatus enum
 */
function mapPaymentStatus(
  txcStatus: TxcPaymentStatus
): "PENDING" | "PAID" | "FAILED" | "CANCELLED" | "REFUNDED" {
  switch (txcStatus) {
    case "COMPLETED":
    case "OVERPAID":
      return "PAID";
    case "EXPIRED":
    case "CANCELLED":
      return "CANCELLED";
    case "REFUNDED":
      return "REFUNDED";
    case "UNDERPAID":
      return "FAILED";
    case "PENDING":
      return "PENDING";
    case "DETECTED":
    case "CONFIRMING":
    default:
      return "PENDING";
  }
}

/**
 * Map payment status to order status
 */
function mapOrderStatus(
  paymentStatus: "PENDING" | "PAID" | "FAILED" | "CANCELLED" | "REFUNDED"
): "PENDING" | "COMPLETE" | "CANCELLED" | "REFUNDED" {
  switch (paymentStatus) {
    case "PAID":
      return "COMPLETE";
    case "CANCELLED":
    case "FAILED":
      return "CANCELLED";
    case "REFUNDED":
      return "REFUNDED";
    default:
      return "PENDING";
  }
}

export async function POST(request: NextRequest) {
  try {
    const payload = await request.text();
    const signature = request.headers.get("X-Webhook-Signature");

    // Verify webhook signature
    if (!signature || !verifyTXCWebhookSignature(payload, signature)) {
      console.error("Invalid webhook signature");
      return Response.json({ error: "Invalid signature" }, { status: 401 });
    }

    const webhookPayload: WebhookPayload = JSON.parse(payload);
    const { event, data, timestamp: payloadTimestamp } = webhookPayload;

    console.log("📥 TXC Webhook received:", event, data.paymentId);

    // Find the payment by transaction ID (TXC payment ID)
    let targetPayment = await prisma.payment.findFirst({
      where: { transactionId: data.paymentId },
      include: { order: true }
    });

    if (!targetPayment) {
      // Try finding by external ID (our order ID)
      if (data.externalId) {
        targetPayment = await prisma.payment.findFirst({
          where: { orderId: data.externalId },
          include: { order: true }
        });

        if (!targetPayment) {
          console.error("Payment not found for webhook:", data.paymentId);
          return Response.json({ error: "Payment not found" }, { status: 404 });
        }
      } else {
        console.error("Payment not found for webhook:", data.paymentId);
        return Response.json({ error: "Payment not found" }, { status: 404 });
      }
    }

    const newPaymentStatus = mapPaymentStatus(data.status);
    const newOrderStatus = mapOrderStatus(newPaymentStatus);

    // Update payment and order status
    await prisma.$transaction([
      // Update payment status
      prisma.payment.update({
        where: { id: targetPayment.id },
        data: {
          status: newPaymentStatus,
          gatewayResponse: webhookPayload as any,
          metadata: {
            ...((targetPayment.metadata as object) || {}),
            lastWebhookEvent: event,
            amountPaid: data.amountPaid,
            amountRequested: data.amountRequested,
            network: data.network,
            currency: data.currency,
            paymentAddress: data.paymentAddress,
            webhookTimestamp: payloadTimestamp
          }
        }
      }),
      // Update order status based on payment
      prisma.order.update({
        where: { id: targetPayment.orderId },
        data: { status: newOrderStatus }
      }),
      // Create a transaction record if payment is completed
      ...(newPaymentStatus === "PAID"
        ? [
            prisma.transaction.create({
              data: {
                paymentId: targetPayment.id,
                amount: targetPayment.amount || 0,
                currency: data.currency,
                status: "SUCCESS",
                transactionId: data.paymentId,
                gatewayResponse: webhookPayload as any,
                paymentMethod: "TXC_CRYPTO" as PaymentMethod,
                gatewayName: "txc-gateway"
              }
            })
          ]
        : [])
    ]);

    console.log(
      `✅ Payment ${targetPayment.id} updated: ${newPaymentStatus}, Order: ${newOrderStatus}`
    );

    // Handle specific events
    switch (event) {
      case "payment.completed":
        // TODO: Send order confirmation email
        // TODO: Update inventory
        // TODO: Notify seller
        console.log(`🎉 Payment completed for order ${targetPayment.orderId}`);
        break;

      case "payment.expired":
        // TODO: Send payment expired notification
        // TODO: Release reserved inventory
        console.log(`⏰ Payment expired for order ${targetPayment.orderId}`);
        break;

      case "payment.underpaid":
        // TODO: Send underpaid notification to customer
        console.log(`⚠️ Payment underpaid for order ${targetPayment.orderId}`);
        break;

      case "payment.failed":
        // TODO: Send payment failed notification
        console.log(`❌ Payment failed for order ${targetPayment.orderId}`);
        break;

      case "payment.pending":
      case "payment.detected":
      case "payment.confirming":
      default:
        console.log(`📌 Payment event ${event} processed`);
    }

    return Response.json({
      success: true,
      message: "Webhook processed successfully"
    });
  } catch (error) {
    console.error("Webhook processing error:", error);
    return Response.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}

// Health check endpoint
export async function GET() {
  return Response.json({
    status: "ok",
    endpoint: "TXC Payment Gateway Webhook",
    timestamp: new Date().toISOString()
  });
}
