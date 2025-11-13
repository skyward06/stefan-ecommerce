import { ShippingZonesPageView } from "pages-sections/admin/shipping/page-view";
import { constructMetadata } from "lib/metadata";

import { getShippingZones, getShippingZonesCount } from "services/shipping-zones";
import { getAllShippingMethod } from "services/shipping-methods";
import { getAllCountry } from "services/shipping";

export async function generateMetadata() {
  return constructMetadata({
    title: "Shipping Zones",
    canonicalUrlRelative: "/admin/shipping/zones"
  });
}

interface Props {
  searchParams: Promise<{ page: string; query: string }>;
}

export default async function ShippingZones({ searchParams }: Props) {
  const { page, query } = await searchParams;

  const zonesPerPage = 10;
  const pageNumber = Number(page) || 1;

  const [zones, zonesCount, countries, shippingMethods] = await Promise.all([
    getShippingZones(pageNumber, zonesPerPage, query),
    getShippingZonesCount(query),
    getAllCountry(),
    getAllShippingMethod()
  ]);

  return (
    <ShippingZonesPageView
      zones={zones}
      countries={countries}
      shippingMethods={shippingMethods}
      totalPages={Math.ceil(zonesCount / zonesPerPage)}
    />
  );
}
