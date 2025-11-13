import { OffersPageView } from "pages-sections/admin/market-1/offers/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({
    title: "Offers",
    canonicalUrlRelative: "/admin/site-settings/offers"
  });
}

export default function Offers() {
  return <OffersPageView />;
}
