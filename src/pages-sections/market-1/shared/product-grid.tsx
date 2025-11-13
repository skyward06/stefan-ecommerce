import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";

import ProductCard from "components/product-card";
import { SectionHeader } from "components/section-header";

interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  rating: number;
  images: string[];
  salePrice: number | null;
}

export default function ProductGridList({
  products,
  heading
}: {
  heading: string;
  products: Product[];
}) {
  return (
    <Box flex="1 1 0">
      <SectionHeader title={heading} />

      <Grid container spacing={3}>
        {products.map((product) => (
          <Grid size={{ lg: 4, sm: 6, xs: 12 }} key={product.id}>
            <ProductCard
              id={product.id}
              slug={product.slug}
              title={product.name}
              price={product.price}
              rating={product.rating}
              imgUrl={product.images[0]}
              salePrice={product.salePrice || undefined}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
