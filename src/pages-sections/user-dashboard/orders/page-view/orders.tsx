import { Fragment } from "react";
import ShoppingBag from "@mui/icons-material/ShoppingBag";
import Pagination from "components/pagination";

import OrderRow from "../order-row";
import OrderNotFound from "../order-not-found";
import DashboardHeader from "../../dashboard-header";
import { Order } from "../types";

interface Props {
  orders: Order[];
  pageCount: number;
}

export function OrdersPageView({ orders, pageCount }: Props) {
  return (
    <Fragment>
      <DashboardHeader Icon={ShoppingBag} title="My Orders" />

      {orders.length > 0 ? (
        orders.map((order) => <OrderRow order={order} key={order.id} />)
      ) : (
        <OrderNotFound />
      )}

      <Pagination pageCount={pageCount} />
    </Fragment>
  );
}
