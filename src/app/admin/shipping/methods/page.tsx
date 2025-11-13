import { ShippingMethodsPageView } from "pages-sections/admin/shipping/page-view";
import { constructMetadata } from "lib/metadata";

import { getShippingMethods, getShippingMethodsCount } from "services/shipping-methods";
import { getAllShippingZones } from "services/shipping-zones";

export async function generateMetadata() {
  return constructMetadata({
    title: "Shipping Methods",
    canonicalUrlRelative: "/admin/shipping/methods"
  });
}

interface Props {
  searchParams: Promise<{ page: string; query: string }>;
}

export default async function ShippingMethods({ searchParams }: Props) {
  const { page, query } = await searchParams;

  const methodsPerPage = 10;
  const pageNumber = Number(page) || 1;

  const [methods, methodsCount] = await Promise.all([
    getShippingMethods(pageNumber, methodsPerPage, query),
    getShippingMethodsCount(query)
  ]);

  return (
    <ShippingMethodsPageView
      methods={methods}
      totalPages={Math.ceil(methodsCount / methodsPerPage)}
    />
  );
}
