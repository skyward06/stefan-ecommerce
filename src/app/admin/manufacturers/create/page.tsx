import { CreateManufacturerPageView } from "pages-sections/admin/manufacturers/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({
    title: "Manufacturer Create",
    canonicalUrlRelative: "/admin/manufacturers/create"
  });
}

export default function ManufacturerCreate() {
  return <CreateManufacturerPageView />;
}
