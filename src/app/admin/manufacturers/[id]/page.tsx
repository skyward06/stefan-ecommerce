import { notFound } from "next/navigation";

import { EditManufacturerPageView } from "pages-sections/admin/manufacturers/page-view";
import { constructMetadata } from "lib/metadata";
import { getManufacturer } from "services/manufacturers";
import type Manufacturer from "models/Manufacturer.model";

export async function generateMetadata({ params }: Props) {
  const { id } = await params;

  const manufacturer = await getManufacturer(id);
  if (!manufacturer) {
    notFound();
  }

  return constructMetadata({
    title: manufacturer.name,
    canonicalUrlRelative: `/admin/manufacturers/${id}`
  });
}

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ManufacturerEdit({ params }: Props) {
  const { id } = await params;

  const manufacturer = await getManufacturer(id);
  if (!manufacturer) {
    notFound();
  }

  return <EditManufacturerPageView manufacturer={manufacturer as Manufacturer} />;
}
