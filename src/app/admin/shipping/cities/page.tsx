import { CitiesPageView } from "pages-sections/admin/shipping/page-view";
import { constructMetadata } from "lib/metadata";
import { getAllState, getCities, getCitiesCount } from "services/shipping";

export async function generateMetadata() {
  return constructMetadata({
    title: "Cities",
    canonicalUrlRelative: "/admin/shipping/cities"
  });
}

interface Props {
  searchParams: Promise<{ page: string; query: string }>;
}

export default async function ShippingCities({ searchParams }: Props) {
  const { page, query } = await searchParams;

  const citiesPerPage = 10;
  const pageNumber = Number(page) || 1;

  const [cities, citiesCount, states] = await Promise.all([
    getCities(pageNumber, citiesPerPage, query),
    getCitiesCount(query),
    getAllState()
  ]);

  return (
    <CitiesPageView
      cities={cities}
      states={states}
      totalPages={Math.ceil(citiesCount / citiesPerPage)}
    />
  );
}
