import { OrdersPageView } from "pages-sections/admin/orders/page-view";
import { constructMetadata } from "lib/metadata";
import { getOrders, getOrdersCount } from "services/orders";

export async function generateMetadata() {
  return constructMetadata({
    title: "Orders",
    canonicalUrlRelative: "/admin/orders"
  });
}

interface Props {
  searchParams: Promise<{ page: string; query: string }>;
}

export default async function Orders({ searchParams }: Props) {
  const { page, query } = await searchParams;

  const ordersPerPage = 10;
  const pageNumber = Number(page) || 1;

  const [orders, ordersCount] = await Promise.all([
    getOrders({ query, page: pageNumber, take: ordersPerPage }),
    getOrdersCount({ query })
  ]);

  return (
    <OrdersPageView orders={orders} totalPages={Math.ceil(ordersCount / ordersPerPage)} />
  );
}
