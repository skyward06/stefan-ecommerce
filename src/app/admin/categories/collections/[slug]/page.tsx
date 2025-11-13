import { CategoryCollectionDetailsPageView } from "pages-sections/admin/category-collections/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({
    title: "Category Collection Details",
    canonicalUrlRelative: "/admin/categories/collections/[slug]"
  });
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function CategoryCollectionDetails({ params }: Props) {
  const { slug } = await params;
  return <CategoryCollectionDetailsPageView slug={slug} />;
}
