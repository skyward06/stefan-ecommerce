import { notFound } from "next/navigation";

import { OrderConfirmationPageView } from "pages-sections/order-confirmation";
import { constructMetadata } from "lib/metadata";
import stripe from "lib/stripe";

export async function generateMetadata() {
  return constructMetadata({
    title: "Order Confirmation",
    canonicalUrlRelative: "/order-confirmation"
  });
}

interface Props {
  searchParams: Promise<{ sessionId: string }>;
}

export default async function OrderConfirmation({ searchParams }: Props) {
  try {
    const { sessionId } = await searchParams;
    if (!sessionId) {
      return notFound();
    }

    // await stripe.checkout.sessions.retrieve(sessionId);

    return <OrderConfirmationPageView />;
  } catch (error) {
    return notFound();
  }
}
