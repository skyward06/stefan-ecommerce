import { CollectionPageView } from "pages-sections/admin/collections/page-view";
import { constructMetadata } from "lib/metadata";
import { getAllCollections, getCollectionsCount } from "services/collection";

export async function generateMetadata() {
  return constructMetadata({
    title: "Collections",
    canonicalUrlRelative: "/admin/products/collection"
  });
}

interface Props {
  searchParams: Promise<{ page: string; query: string }>;
}

export default async function Collection({ searchParams }: Props) {
  const { page, query } = await searchParams;

  const collectionsPerPage = 10;
  const pageNumber = Number(page) || 1;

  const [collections, collectionsCount] = await Promise.all([
    getAllCollections(pageNumber, collectionsPerPage, query),
    getCollectionsCount(query)
  ]);

  return (
    <CollectionPageView
      collections={collections}
      totalPages={Math.ceil(collectionsCount / collectionsPerPage)}
    />
  );
}
