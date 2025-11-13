import { memo } from "react";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";

import { FlexBetween } from "components/flex-box";
import { currency } from "lib/helpers";

import { CartItem } from "models/Cart.model";

interface Props {
  total: number;
  items: CartItem[];
  shippingRate?: number;
}

function OrderSummery({ items, total, shippingRate = 0 }: Props) {
  return (
    <>
      <Typography variant="h6" sx={{ mb: 2, color: "secondary.900" }}>
        Your order
      </Typography>

      {items.map(({ product, quantity, id, price }) => (
        <FlexBetween mb={1.5} key={id}>
          <p>
            {quantity} x {product.name}
          </p>

          <p>{currency(price)}</p>
        </FlexBetween>
      ))}

      {/* <Divider sx={{ my: 3, borderColor: "grey.300" }} />

            <SummeryItem title="Subtotal" value={2610} />
            <SummeryItem title="Shipping" />
            <SummeryItem title="Tax" value={40} />
            <SummeryItem title="Discount" mb={3} /> */}

      <Divider sx={{ mb: 1, borderColor: "grey.300" }} />

      <SummeryItem title="Shipping" value={shippingRate} />

      <SummeryItem title="Total" value={total} color="inherit" />
    </>
  );
}

export default memo(OrderSummery);

function SummeryItem({
  title,
  mb = 0.5,
  value = 0,
  color = "grey.600"
}: {
  mb?: number;
  title: string;
  value?: number;
  color?: string;
}) {
  return (
    <FlexBetween mb={mb}>
      <Typography variant="body1" color={color}>
        {title}:
      </Typography>

      <Typography variant="h6">{value ? currency(value) : "-"}</Typography>
    </FlexBetween>
  );
}
