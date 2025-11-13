import { redirect } from "next/navigation";
import { CheckoutPageView } from "pages-sections/checkout/page-view";

import { getCurrentUser } from "lib/auth";
import { constructMetadata } from "lib/metadata";

import { getCart } from "services/cart";
import { getAddresses } from "services/address";
import { getAllCountry } from "services/shipping";

import Cart from "models/Cart.model";

export async function generateMetadata() {
  return constructMetadata({
    title: "Checkout",
    canonicalUrlRelative: "/checkout"
  });
}

export default async function Checkout() {
  const user = await getCurrentUser();
  if (!user?.id) {
    return redirect("/login?callbackUrl=/checkout");
  }

  const [cart, addresses, countries] = await Promise.all([
    getCart(),
    getAddresses(user.id),
    getAllCountry()
  ]);

  return (
    <CheckoutPageView cart={cart as Cart} addresses={addresses} countries={countries} />
  );
}
