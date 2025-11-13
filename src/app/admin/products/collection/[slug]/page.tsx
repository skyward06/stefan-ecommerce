import { CollectionDetailsPageView } from "pages-sections/admin/collections/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({
    title: "Edit Collection"
  });
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function CollectionDetails({ params }: Props) {
  const { slug } = await params;
  return <CollectionDetailsPageView slug={slug} />;
}
