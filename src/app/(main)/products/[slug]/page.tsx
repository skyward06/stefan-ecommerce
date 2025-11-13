import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { type Product, ProductDetailsPageView } from "pages-sections/product-details";
import { constructMetadata } from "lib/metadata";
import { getProduct } from "./api";

async function getProductData({ params }: Params) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  return product;
}

interface Params {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const product = await getProductData({ params });

  return constructMetadata({
    title: product.seoTitle || product.name,
    description: product.seoDescription || product.description,
    canonicalUrlRelative: `/products/${product.slug}`,
    keywords: product.seoKeywords,
    openGraph: {
      title: product.seoTitle || product.name,
      description: product.seoDescription || product.description,
      images: [{ alt: product.name, url: product.images[0], width: 1200, height: 630 }]
    }
  });
}

// export async function generateStaticParams() {
//   const products = await getProductSlugs();
//   return products.map(({ slug }) => ({ slug }));
// }

export default async function ProductDetails({ params }: Params) {
  const product = await getProductData({ params });

  return <ProductDetailsPageView product={product as Product} />;
}
