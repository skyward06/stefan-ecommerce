import { CreateBrandPageView } from "pages-sections/admin/brands/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({
    title: "Brand Create",
    canonicalUrlRelative: "/admin/brands/create"
  });
}

export default function BrandCreate() {
  return <CreateBrandPageView />;
}
