import { Fragment } from "react";
import ShoppingBag from "@mui/icons-material/ShoppingBag";

import OrderSummery from "../order-summery";
import OrderProgress from "../order-progress";
import OrderedProducts from "../ordered-products";
import DashboardHeader from "../../dashboard-header";
import { OrderDetails } from "../types";

export function OrderDetailsPageView({ order }: { order: OrderDetails }) {
  return (
    <Fragment>
      <DashboardHeader
        Icon={ShoppingBag}
        buttonText="Back"
        title="Order Details"
        href="/dashboard/orders"
      />

      {order.status !== "CANCELLED" && (
        <OrderProgress
          orderStatus={order.status}
          orderDate={order.createdAt}
          deliverAt={order.deliveredAt}
          updatedAt={order.updatedAt}
        />
      )}

      <OrderedProducts
        id={order.id}
        items={order.items}
        createdAt={order.createdAt}
        deliverAt={order.deliveredAt}
      />

      <OrderSummery
        taxFee={order.taxFee}
        status={order.status}
        subTotal={order.subTotal}
        totalAmount={order.totalAmount}
        deliveryAddress={order.deliveryAddress}
        paymentMethod={order.payment.paymentMethod}
        shippingRate={order.shippingRate?.rate || 0}
        shippingMethod={order.shippingMethod?.name || "Free Shipping"}
      />
    </Fragment>
  );
}
