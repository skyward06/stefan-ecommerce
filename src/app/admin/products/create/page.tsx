import { ProductCreatePageView } from "pages-sections/admin/products/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({
    title: "Product Create",
    canonicalUrlRelative: "/admin/products/create"
  });
}

export default function ProductCreate() {
  return <ProductCreatePageView />;
}
