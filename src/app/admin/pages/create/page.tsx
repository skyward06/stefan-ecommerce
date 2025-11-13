import { PageCreatePageView } from "pages-sections/admin/pages/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({
    title: "Page Create",
    canonicalUrlRelative: "/admin/pages/create"
  });
}

export default function PageCreate() {
  return <PageCreatePageView />;
}
