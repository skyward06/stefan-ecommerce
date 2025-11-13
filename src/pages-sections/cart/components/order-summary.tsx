import Link from "next/link";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";

import { currency } from "lib/helpers";
import { SummaryRoot } from "../styles";
import { CartItem } from "models/Cart.model";

export default function OrderSummary({ items }: { items: CartItem[] }) {
  const total = items.reduce((acc, curr) => acc + curr.price * curr.quantity, 0);

  return (
    <SummaryRoot>
      <Typography variant="h5" className="title">
        Order Summary
      </Typography>

      {items.map(({ product, quantity, id, price }) => (
        <div className="list-item" key={id}>
          <p>
            {quantity} x {product.name}
          </p>

          <p className="price">{currency(price * quantity)}</p>
        </div>
      ))}

      <Divider sx={{ my: 2, borderColor: "grey.300" }} />

      <Typography variant="h2">Total: {currency(total)}</Typography>

      <Button
        fullWidth
        disableElevation
        size="large"
        color="primary"
        href="/checkout"
        variant="contained"
        LinkComponent={Link}
        className="checkout-btn"
      >
        Checkout
      </Button>
    </SummaryRoot>
  );
}
