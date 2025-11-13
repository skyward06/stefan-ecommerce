import { EditProductPageView } from "pages-sections/admin/products/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({
    title: "Product Details"
  });
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ProductEdit({ params }: Props) {
  const { slug } = await params;
  return <EditProductPageView slug={slug} />;
}
