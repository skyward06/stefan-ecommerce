import { redirect } from "next/navigation";

import { CreateAddressPageView } from "pages-sections/user-dashboard/address/page-view";
import { constructMetadata } from "lib/metadata";
import { getCurrentUser } from "lib/auth";

export async function generateMetadata() {
  return constructMetadata({
    title: "Create Address",
    canonicalUrlRelative: "/dashboard/address/create"
  });
}

export default async function CreateAddress() {
  const currentUser = await getCurrentUser();
  if (!currentUser?.id) {
    redirect("/login?callbackUrl=/dashboard/address/create");
  }

  return <CreateAddressPageView />;
}
