import { StatesPageView } from "pages-sections/admin/shipping/page-view";
import { constructMetadata } from "lib/metadata";
import { getAllCountry, getStates, getStatesCount } from "services/shipping";

export async function generateMetadata() {
  return constructMetadata({
    title: "States",
    canonicalUrlRelative: "/admin/shipping/states"
  });
}

interface Props {
  searchParams: Promise<{ page: string; query: string }>;
}

export default async function ShippingStates({ searchParams }: Props) {
  const { page, query } = await searchParams;

  const statesPerPage = 10;
  const pageNumber = Number(page) || 1;

  const [states, statesCount, countries] = await Promise.all([
    getStates(pageNumber, statesPerPage, query),
    getStatesCount(query),
    getAllCountry()
  ]);

  return (
    <StatesPageView
      states={states}
      countries={countries}
      totalPages={Math.ceil(statesCount / statesPerPage)}
    />
  );
}
