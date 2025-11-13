import { ServiceCreatePageView } from "pages-sections/admin/services/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({
    title: "Create Service",
    canonicalUrlRelative: "/admin/services/create"
  });
}

export default function CreateService() {
  return <ServiceCreatePageView />;
}
