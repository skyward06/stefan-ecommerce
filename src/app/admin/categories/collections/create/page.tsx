import { CategoryCollectionCreatePageView } from "pages-sections/admin/category-collections/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({
    title: "Create Category Collection",
    canonicalUrlRelative: "/admin/categories/collections/create"
  });
}

export default function CreateCategoryCollection() {
  return <CategoryCollectionCreatePageView />;
}
