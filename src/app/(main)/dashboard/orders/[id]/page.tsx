import { notFound } from "next/navigation";

import {
  OrderDetailsPageView,
  type OrderDetails
} from "pages-sections/user-dashboard/orders/page-view";
import { constructMetadata } from "lib/metadata";
import { getOrderById } from "services/orders";

export async function generateMetadata() {
  return constructMetadata({
    title: "Order Details",
    canonicalUrlRelative: "/dashboard/orders"
  });
}

interface Props {
  params: Promise<{ id: string }>;
}

export default async function OrderDetailsPage({ params }: Props) {
  const { id } = await params;
  const order = await getOrderById(id);

  if (!order) {
    notFound();
  }

  return <OrderDetailsPageView order={order as OrderDetails} />;
}
