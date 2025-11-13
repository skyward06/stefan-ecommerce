import { CategoryCollectionsPageView } from "pages-sections/admin/category-collections/page-view";
import { constructMetadata } from "lib/metadata";
import { getCategoryCollections } from "./api";

export async function generateMetadata() {
  return constructMetadata({
    title: "Category Collections",
    canonicalUrlRelative: "/admin/categories/collections"
  });
}

export default async function CategoryCollections() {
  const collections = await getCategoryCollections();
  return <CategoryCollectionsPageView collections={collections} />;
}
