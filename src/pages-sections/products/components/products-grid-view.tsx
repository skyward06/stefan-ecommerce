import { memo } from "react";

import Grid from "@mui/material/Grid";
import ProductCard from "components/product-card";

import type { Product } from "../types";

function ProductsGridView({ products }: { products: Product[] }) {
  return (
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
            salePrice={product.salePrice}
          />
        </Grid>
      ))}
    </Grid>
  );
}

export default memo(ProductsGridView);
