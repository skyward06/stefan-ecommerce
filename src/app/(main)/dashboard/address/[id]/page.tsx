import { notFound, redirect } from "next/navigation";

import { AddressDetailsPageView } from "pages-sections/user-dashboard/address/page-view";
import { getCurrentUser } from "lib/auth";
import { constructMetadata } from "lib/metadata";
import { getAddress } from "services/address";

export async function generateMetadata() {
  return constructMetadata({
    title: "Address",
    canonicalUrlRelative: "/dashboard/address"
  });
}

interface Props {
  params: Promise<{ id: string }>;
}

export default async function Address({ params }: Props) {
  const { id } = await params;

  const currentUser = await getCurrentUser();
  if (!currentUser?.id) {
    redirect("/login?callbackUrl=/dashboard/address");
  }

  const address = await getAddress(id, currentUser.id);
  if (!address) {
    notFound();
  }

  return <AddressDetailsPageView address={address} />;
}
