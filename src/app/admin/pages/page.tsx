import { PagesPageView } from "pages-sections/admin/pages/page-view";
import { constructMetadata } from "lib/metadata";
import { getPages, getPagesCount } from "services/pages";

export async function generateMetadata() {
  return constructMetadata({
    title: "Pages",
    canonicalUrlRelative: "/admin/pages"
  });
}

interface Props {
  searchParams: Promise<{ page: string; query: string }>;
}

export default async function Pages({ searchParams }: Props) {
  const { page, query } = await searchParams;

  const pagesPerPage = 10;
  const pageNumber = Number(page) || 1;

  const [pages, pagesCount] = await Promise.all([
    getPages(pageNumber, pagesPerPage, query),
    getPagesCount(query)
  ]);

  return (
    <PagesPageView pages={pages} totalPages={Math.ceil(pagesCount / pagesPerPage)} />
  );
}
