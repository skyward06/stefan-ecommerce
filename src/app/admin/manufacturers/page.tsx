import { ManufacturersPageView } from "pages-sections/admin/manufacturers/page-view";
import { constructMetadata } from "lib/metadata";
import { getManufacturers, getManufacturersCount } from "services/manufacturers";
import type Manufacturer from "models/Manufacturer.model";

export async function generateMetadata() {
  return constructMetadata({
    title: "Manufacturers",
    canonicalUrlRelative: "/admin/manufacturers"
  });
}

interface Props {
  searchParams: Promise<{ page: string; query: string }>;
}

export default async function Manufacturers({ searchParams }: Props) {
  const { page, query } = await searchParams;

  const manufacturersPerPage = 10;
  const pageNumber = Number(page) || 1;

  const [manufacturers, manufacturersCount] = await Promise.all([
    getManufacturers({
      query,
      page: pageNumber,
      take: manufacturersPerPage
    }),
    getManufacturersCount(query)
  ]);

  return (
    <ManufacturersPageView
      manufacturers={manufacturers as Manufacturer[]}
      totalPages={Math.ceil(manufacturersCount / manufacturersPerPage)}
    />
  );
}
