import Link from "next/link";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";

import RankBadge from "icons/RankBadge";
import { SectionHeader } from "components/section-header";
import TopRatingProductCard from "./top-rating-product-card";

import { getTopRatedProducts } from "services/products";

export default async function TopRatings() {
  const products = await getTopRatedProducts();
  if (!products || !products.length) return null;

  return (
    <Grid size={{ md: 6, xs: 12 }}>
      <SectionHeader icon={<RankBadge />} title="Top Ratings" />

      <Card className="p-1">
        <Grid container spacing={4}>
          {products.map((product) => (
            <Grid size={{ md: 3, xs: 6 }} key={product.id}>
              <Link href={`/products/${product.slug}`}>
                <TopRatingProductCard
                  title={product.name}
                  rating={product.rating}
                  imgUrl={product.images[0]}
                  reviewCount={product.reviews.length}
                  price={product.salePrice || product.price}
                />
              </Link>
            </Grid>
          ))}
        </Grid>
      </Card>
    </Grid>
  );
}
