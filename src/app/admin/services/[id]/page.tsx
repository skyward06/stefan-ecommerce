import { notFound } from "next/navigation";

import { ServiceEditPageView } from "pages-sections/admin/services/page-view";
import { constructMetadata } from "lib/metadata";
import { getServiceById } from "services/services";
import type Service from "models/Service.model";

export async function generateMetadata() {
  return constructMetadata({
    title: "Edit Service"
  });
}

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditService({ params }: Props) {
  const { id } = await params;
  const service = await getServiceById(id);

  if (!service) {
    return notFound();
  }

  return <ServiceEditPageView service={service as Service} />;
}
