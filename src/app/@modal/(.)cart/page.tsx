import Drawer from "./drawer";
import MiniCart from "components/mini-cart";

import { constructMetadata } from "lib/metadata";
import { getCart } from "services/cart";
import Cart from "models/Cart.model";

export async function generateMetadata() {
  return constructMetadata({
    title: "Cart",
    canonicalUrlRelative: "/cart"
  });
}

export default async function CartPage() {
  const cart = await getCart();

  return (
    <Drawer>
      <MiniCart cart={cart as Cart} />
    </Drawer>
  );
}
