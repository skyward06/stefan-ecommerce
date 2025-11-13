import { notFound } from "next/navigation";

import { PageEditPageView } from "pages-sections/admin/pages/page-view";
import { constructMetadata } from "lib/metadata";
import { getPage } from "services/pages";

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;

  const page = await getPage(slug);
  if (!page) {
    notFound();
  }

  return constructMetadata({
    title: page.title,
    canonicalUrlRelative: `/admin/pages/${slug}`
  });
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function PageEdit({ params }: Props) {
  const { slug } = await params;

  const page = await getPage(slug);
  if (!page) {
    notFound();
  }

  return <PageEditPageView page={page} />;
}
