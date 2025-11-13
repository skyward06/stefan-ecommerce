import { redirect } from "next/navigation";

import { AddressPageView } from "pages-sections/user-dashboard/address/page-view";
import { getCurrentUser } from "lib/auth";
import { constructMetadata } from "lib/metadata";
import { getAddresses } from "services/address";

export async function generateMetadata() {
  return constructMetadata({
    title: "Addresses",
    canonicalUrlRelative: "/dashboard/address"
  });
}

export default async function Address() {
  const currentUser = await getCurrentUser();
  if (!currentUser?.id) {
    redirect("/login?callbackUrl=/dashboard/address");
  }

  const addresses = await getAddresses(currentUser.id);

  return <AddressPageView addresses={addresses} />;
}
