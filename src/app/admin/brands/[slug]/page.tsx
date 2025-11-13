import { notFound } from "next/navigation";

import { EditBrandPageView } from "pages-sections/admin/brands/page-view";
import { constructMetadata } from "lib/metadata";
import { getBrand } from "services/brands";

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;

  const brand = await getBrand(slug);
  if (!brand) notFound();

  return constructMetadata({
    title: brand.name,
    canonicalUrlRelative: `/admin/brands/${slug}`
  });
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function BrandEdit({ params }: Props) {
  const { slug } = await params;

  return <EditBrandPageView slug={slug} />;
}
