import { ProductsPageView } from "pages-sections/admin/products/page-view";
import { constructMetadata } from "lib/metadata";
import { getAllProducts, getProductsCount } from "services/products";

export async function generateMetadata() {
  return constructMetadata({
    title: "Products",
    canonicalUrlRelative: "/admin/products"
  });
}

interface Props {
  searchParams: Promise<{ page: string; query: string; shop: string }>;
}

export default async function Products({ searchParams }: Props) {
  const { page, query, shop } = await searchParams;

  const productsPerPage = 10;
  const pageNumber = Number(page) || 1;

  const [products, productsCount] = await Promise.all([
    getAllProducts(pageNumber, productsPerPage, query, shop),
    getProductsCount(query)
  ]);

  return (
    <ProductsPageView
      products={products}
      totalPages={Math.ceil(productsCount / productsPerPage)}
    />
  );
}
