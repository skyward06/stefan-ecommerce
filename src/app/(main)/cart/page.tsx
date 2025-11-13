import { CartPageView } from "pages-sections/cart/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({
    title: "Cart",
    canonicalUrlRelative: "/cart"
  });
}

export default function Cart() {
  return <CartPageView />;
}
