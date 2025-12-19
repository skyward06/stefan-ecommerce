import { getRecentOrders } from "../api/get-recent-orders";
import RecentPurchaseClient from "./recent-purchase-client";

export default async function RecentPurchase() {
  const orders = await getRecentOrders();

  return <RecentPurchaseClient orders={orders} />;
}
