import { redirect } from "next/navigation";

import { OrdersPageView, Order } from "pages-sections/user-dashboard/orders/page-view";
import { getCurrentUser } from "lib/auth";
import { constructMetadata } from "lib/metadata";
import { getOrdersByUser, getUserOrdersCount } from "services/orders";

export async function generateMetadata() {
  return constructMetadata({
    title: "Orders",
    canonicalUrlRelative: "/dashboard/orders"
  });
}

interface Props {
  searchParams: Promise<{ page: string }>;
}

export default async function Orders({ searchParams }: Props) {
  const { page } = await searchParams;

  const user = await getCurrentUser();
  if (!user.id) {
    redirect("/login?callbackUrl=/dashboard/orders");
  }

  const pageSize = 10;
  const pageNumber = parseInt(page) || 1;

  const [orders, totalOrders] = await Promise.all([
    getOrdersByUser({ pageSize, page: pageNumber, userId: user.id }),
    getUserOrdersCount(user.id)
  ]);

  return (
    <OrdersPageView
      orders={orders as Order[]}
      pageCount={Math.ceil(totalOrders / pageSize)}
    />
  );
}
