import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";

import CartItem from "./components/cart-item";
import EmptyCart from "./components/empty-cart";
import OrderSummary from "./components/order-summary";

import { getCart } from "services/cart";
import type { CartItem as CartItemType } from "models/Cart.model";

export async function CartPageView() {
  const cart = await getCart();

  if (cart?.items.length === 0) {
    return <EmptyCart />;
  }

  return (
    <Container className="mt-2 mb-2">
      <Grid container spacing={3}>
        <Grid size={{ md: 8, xs: 12 }}>
          {cart.items.map((item) => (
            <CartItem key={item.id} item={item as CartItemType} />
          ))}
        </Grid>

        <Grid size={{ md: 4, xs: 12 }}>
          <OrderSummary items={cart.items as CartItemType[]} />
        </Grid>
      </Grid>
    </Container>
  );
}
