import { CountriesPageView } from "pages-sections/admin/shipping/page-view";
import { constructMetadata } from "lib/metadata";
import { getCountries, getCountriesCount } from "services/shipping";

export async function generateMetadata() {
  return constructMetadata({
    title: "Countries",
    canonicalUrlRelative: "/admin/shipping/countries"
  });
}

interface Props {
  searchParams: Promise<{ page: string; query: string }>;
}

export default async function ShippingCountries({ searchParams }: Props) {
  const { page, query } = await searchParams;

  const countriesPerPage = 10;
  const pageNumber = Number(page) || 1;

  const [countries, countriesCount] = await Promise.all([
    getCountries(pageNumber, countriesPerPage, query),
    getCountriesCount(query)
  ]);

  return (
    <CountriesPageView
      countries={countries}
      totalPages={Math.ceil(countriesCount / countriesPerPage)}
    />
  );
}
