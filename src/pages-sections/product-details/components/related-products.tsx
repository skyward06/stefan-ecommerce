import { memo } from "react";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

import ProductCard from "components/product-card";
import { getRelatedProducts } from "services/products";

async function RelatedProducts({ categoryId }: { categoryId: string }) {
  const products = await getRelatedProducts(categoryId);
  if (!products.length) return null;

  return (
    <div className="mb-4">
      <Typography variant="h3" sx={{ mb: 3 }}>
        Related Products
      </Typography>

      <Grid container spacing={3}>
        {products.map((product) => (
          <Grid size={{ lg: 3, md: 4, sm: 6, xs: 12 }} key={product.id}>
            <ProductCard
              id={product.id}
              slug={product.slug}
              title={product.name}
              price={product.price}
              rating={product.rating}
              imgUrl={product.images[0]}
              salePrice={product.salePrice ?? undefined}
            />
          </Grid>
        ))}
      </Grid>
    </div>
  );
}

export default memo(RelatedProducts);
