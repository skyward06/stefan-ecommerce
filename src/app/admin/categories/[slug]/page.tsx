import { EditCategoryPageView } from "pages-sections/admin/categories/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({
    title: "Category"
  });
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function EditCategory({ params }: Props) {
  const { slug } = await params;
  return <EditCategoryPageView slug={slug} />;
}
