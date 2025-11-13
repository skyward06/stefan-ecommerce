import { notFound } from "next/navigation";

import { EditAttributePageView } from "pages-sections/admin/attributes/page-view";
import { constructMetadata } from "lib/metadata";
import { getAttributeBySlug } from "services/attributes";

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;

  const attribute = await getAttributeBySlug(slug);
  if (!attribute || !attribute.id) {
    notFound();
  }

  return constructMetadata({
    title: attribute.name,
    canonicalUrlRelative: `/admin/attributes/${slug}`
  });
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function EditAttribute({ params }: Props) {
  const { slug } = await params;
  const attribute = await getAttributeBySlug(slug);

  if (!attribute || !attribute.id) {
    notFound();
  }

  return <EditAttributePageView attribute={attribute} />;
}
