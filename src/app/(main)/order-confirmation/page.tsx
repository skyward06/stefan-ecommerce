import { notFound } from "next/navigation";

import { OrderConfirmationPageView } from "pages-sections/order-confirmation";
import { constructMetadata } from "lib/metadata";
import { getTXCPaymentById } from "lib/txc-gateway";
import prisma from "lib/prisma";

export async function generateMetadata() {
  return constructMetadata({
    title: "Order Confirmation",
    canonicalUrlRelative: "/order-confirmation"
  });
}

interface Props {
  searchParams: Promise<{
    sessionId?: string;
    paymentId?: string;
    orderId?: string;
  }>;
}

export default async function OrderConfirmation({ searchParams }: Props) {
  try {
    const { sessionId, paymentId, orderId } = await searchParams;

    // Handle TXC Payment Gateway confirmation by paymentId
    if (paymentId) {
      const txcPayment = await getTXCPaymentById(paymentId);

      if (!txcPayment) {
        return notFound();
      }

      // Check if payment is completed
      const isCompleted =
        txcPayment.status === "COMPLETED" || txcPayment.status === "OVERPAID";

      // Get order details if orderId is provided
      let order = null;
      if (orderId) {
        order = await prisma.order.findUnique({
          where: { id: orderId },
          include: {
            items: { include: { product: true } },
            payment: true
          }
        });
      }

      return (
        <OrderConfirmationPageView
          paymentStatus={txcPayment.status}
          isCompleted={isCompleted}
          order={order}
          paymentId={paymentId}
        />
      );
    }

    // Handle TXC Payment Gateway confirmation by orderId only
    if (orderId) {
      const order = await prisma.order.findUnique({
        where: { id: orderId },
        include: {
          items: { include: { product: true } },
          payment: true
        }
      });

      if (!order) {
        return notFound();
      }

      // Get payment status from our database
      const payment = order.payment;
      const isCompleted = payment?.status === "PAID";

      // Try to get TXC payment status if we have a transaction ID
      let txcStatus = payment?.status === "PAID" ? "COMPLETED" : "PENDING";
      if (payment?.transactionId) {
        try {
          const txcPayment = await getTXCPaymentById(payment.transactionId);
          if (txcPayment) {
            txcStatus = txcPayment.status;
          }
        } catch (e) {
          console.error("Failed to fetch TXC payment status:", e);
        }
      }

      return (
        <OrderConfirmationPageView
          paymentStatus={txcStatus}
          isCompleted={isCompleted}
          order={order}
          paymentId={payment?.transactionId || undefined}
        />
      );
    }

    // Handle legacy Stripe confirmation (sessionId)
    if (sessionId) {
      // For backward compatibility with Stripe
      return <OrderConfirmationPageView />;
    }

    return notFound();
  } catch (error) {
    return notFound();
  }
}
