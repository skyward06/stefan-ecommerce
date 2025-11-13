import { ProductsPageView, type Product } from "pages-sections/products";
import { constructMetadata } from "lib/metadata";

import { getBrandName, getCategoryName, getSearchProducts } from "./api";
import type { SearchParams } from "./types";

export async function generateMetadata({ searchParams }: Props) {
  const params = await searchParams;
  const { query, category, brand } = params;

  let title = "Products";
  let description = "Browse our wide selection of products";

  if (query) {
    title = `Search: "${query}"`;
    description = `Search results for ${query}`;
  } else if (category) {
    const categoryName = await getCategoryName(category);

    title = `${categoryName} Products`;
    description = `Shop the best ${categoryName} products`;
  } else if (brand) {
    const brandName = await getBrandName(brand);

    title = `${brandName} Products`;
    description = `Official ${brandName} products and accessories`;
  }

  return constructMetadata({
    title,
    description,
    canonicalUrlRelative: "/products"
  });
}

interface Props {
  searchParams: Promise<SearchParams>;
}

export default async function Products({ searchParams }: Props) {
  const params = await searchParams;
  const { products, productsCount, take } = await getSearchProducts(params);

  return (
    <ProductsPageView
      pageSize={take}
      productsCount={productsCount}
      products={products as Product[]}
      isListView={params.view === "list"}
    />
  );
}
