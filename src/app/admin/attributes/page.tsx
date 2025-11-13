import { AttributesPageView } from "pages-sections/admin/attributes/page-view";
import { constructMetadata } from "lib/metadata";
import { getAttributes, getAttributesCount } from "services/attributes";

export async function generateMetadata() {
  return constructMetadata({
    title: "Product Attributes",
    canonicalUrlRelative: "/admin/attributes"
  });
}

interface Props {
  searchParams: Promise<{ page: string }>;
}

export default async function Attributes({ searchParams }: Props) {
  const { page } = await searchParams;

  const attributesPerPage = 10;
  const pageNumber = Number(page) || 1;

  const [attributes, attributesCount] = await Promise.all([
    getAttributes(pageNumber, attributesPerPage),
    getAttributesCount()
  ]);

  return (
    <AttributesPageView
      attributes={attributes}
      totalPages={Math.ceil(attributesCount / attributesPerPage)}
    />
  );
}
