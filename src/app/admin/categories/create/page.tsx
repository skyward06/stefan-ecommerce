import { CreateCategoryPageView } from "pages-sections/admin/categories/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({
    title: "Create Category",
    canonicalUrlRelative: "/admin/categories/create"
  });
}

export default function CreateCategory() {
  return <CreateCategoryPageView />;
}
