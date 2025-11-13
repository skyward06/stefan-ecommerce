import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

import OrderActions from "../order-actions";
import TotalSummery from "../total-summery";
import OrderedProduct from "../ordered-product";
import ShippingAddress from "../shipping-address";

import { OrderDetails } from "../types";

export function OrderDetailsPageView({ order }: { order: OrderDetails }) {
  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Order Details
      </Typography>

      <Grid container spacing={3}>
        <Grid size={12}>
          <Card className="p-2">
            <OrderActions
              id={order.id}
              status={order.status}
              createdAt={order.createdAt}
              paymentStatus={order.payment.status}
            />

            {order.items.map((item) => (
              <OrderedProduct item={item} key={item.id} />
            ))}
          </Card>
        </Grid>

        <Grid size={{ md: 6, xs: 12 }}>
          <ShippingAddress
            orderStatus={order.status}
            deliveryAddress={order.deliveryAddress}
            paymentMethod={order.payment.paymentMethod}
            transactionId={order.payment.transactionId}
          />
        </Grid>

        <Grid size={{ md: 6, xs: 12 }}>
          <TotalSummery
            total={order.totalAmount}
            subTotal={order.subTotal}
            shippingRate={order.shippingRate?.rate || 0}
            shippingMethod={order.shippingMethod?.name || "Free Shipping"}
          />
        </Grid>
      </Grid>
    </div>
  );
}
