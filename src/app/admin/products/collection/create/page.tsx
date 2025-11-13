import { CollectionCreatePageView } from "pages-sections/admin/collections/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({
    title: "Create Collection",
    canonicalUrlRelative: "/admin/products/collection/create"
  });
}

export default function CreateCollection() {
  return <CollectionCreatePageView />;
}
