import { cookies } from "next/headers";
import Stripe from "stripe";

import prisma from "lib/prisma";
import stripe from "lib/stripe";
import { OrderService } from "app/api/checkout/order";

export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get("Stripe-Signature")!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET_KEY!
    );
  } catch (error) {
    console.error("Webhook signature verification failed:", error);

    return Response.json(
      { error: "Webhook signature verification failed" },
      { status: 400 }
    );
  }

  const orderService = new OrderService();

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;

        const userId = session.metadata?.userId;
        const orderId = session.metadata?.orderId;
        // const orderIds = parseJson<string[]>(session.metadata?.orderIds || "[]");

        // Confirm payments for order
        if (orderId) {
          await orderService.confirmPayment(orderId, session.payment_intent as string);
        }

        // Clear cart
        if (userId) {
          await prisma.cart.deleteMany({ where: { userId } });
          const cookieStore = await cookies();
          cookieStore.delete("sessionId");
        }

        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return Response.json({ received: true });
  } catch (error) {
    console.error("Webhook processing error:", error);
    return Response.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
