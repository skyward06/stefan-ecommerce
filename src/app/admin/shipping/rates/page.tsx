import {
  ShippingRatesPageView,
  ShippingZonesPageView
} from "pages-sections/admin/shipping/page-view";
import { constructMetadata } from "lib/metadata";

import { getShippingRates, getShippingRatesCount } from "services/shipping-rates";
import { getAllShippingMethod } from "services/shipping-methods";
import { getAllShippingZones } from "services/shipping-zones";

export async function generateMetadata() {
  return constructMetadata({
    title: "Shipping Rates",
    canonicalUrlRelative: "/admin/shipping/rates"
  });
}

interface Props {
  searchParams: Promise<{ page: string; query: string }>;
}

export default async function ShippingRates({ searchParams }: Props) {
  const { page, query } = await searchParams;

  const ratesPerPage = 10;
  const pageNumber = Number(page) || 1;

  const [rates, ratesCount, shippingMethods, shippingZones] = await Promise.all([
    getShippingRates(pageNumber, ratesPerPage, query),
    getShippingRatesCount(query),
    getAllShippingMethod(),
    getAllShippingZones()
  ]);

  return (
    <ShippingRatesPageView
      rates={rates}
      shippingZones={shippingZones}
      shippingMethods={shippingMethods}
      totalPages={Math.ceil(ratesCount / ratesPerPage)}
    />
  );
}
