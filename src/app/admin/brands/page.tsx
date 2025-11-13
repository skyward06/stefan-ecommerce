import { BrandsPageView } from "pages-sections/admin/brands/page-view";
import { constructMetadata } from "lib/metadata";
import { getBrands, getBrandsCount } from "services/brands";

export async function generateMetadata() {
  return constructMetadata({
    title: "Brands",
    canonicalUrlRelative: "/admin/brands"
  });
}

interface Props {
  searchParams: Promise<{ page: string; query: string }>;
}

export default async function Brands({ searchParams }: Props) {
  const { page, query } = await searchParams;

  const brandsPerPage = 10;
  const pageNumber = Number(page) || 1;

  const [brands, brandsCount] = await Promise.all([
    getBrands(pageNumber, brandsPerPage, query),
    getBrandsCount(query)
  ]);

  return (
    <BrandsPageView brands={brands} totalPages={Math.ceil(brandsCount / brandsPerPage)} />
  );
}
