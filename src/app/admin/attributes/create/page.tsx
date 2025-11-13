import { CreateAttributePageView } from "pages-sections/admin/attributes/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({
    title: "Create Attribute",
    canonicalUrlRelative: "/admin/attributes/create"
  });
}

export default function CreateAttribute() {
  return <CreateAttributePageView />;
}
