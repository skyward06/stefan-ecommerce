import Link from "next/link";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";

import DottedStar from "icons/DottedStar";
import { SectionHeader } from "components/section-header";
import FeaturedProductCard from "./featured-product-card";

import { getFeaturedBrands } from "services/brands";

export default async function FeatureBrands() {
  const brands = await getFeaturedBrands();
  if (!brands || !brands.length) return null;

  return (
    <Grid size={{ md: 6, xs: 12 }}>
      <SectionHeader icon={<DottedStar />} title="Featured Brands" />

      <Card className="p-1">
        <Grid container spacing={3}>
          {brands.map(({ id, name, logo, slug }) => (
            <Grid size={{ sm: 6, xs: 12 }} key={id}>
              <Link href={`/products?brand=${slug}`}>
                <FeaturedProductCard title={name} imgUrl={logo!} />
              </Link>
            </Grid>
          ))}
        </Grid>
      </Card>
    </Grid>
  );
}
