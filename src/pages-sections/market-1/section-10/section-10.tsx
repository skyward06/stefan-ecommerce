import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";

import ProductCard from "components/product-card";
import { SectionHeader } from "components/section-header";

import { COLLECTION_KEYS } from "utils/constants";
import { getCollection } from "services/collection";

export default async function Section10() {
  const collection = await getCollection(COLLECTION_KEYS.moreProducts);
  if (!collection || collection.products.length === 0) return null;

  return (
    <Container className="mb-5">
      <SectionHeader title={collection.name} />

      <Grid container spacing={3}>
        {collection.products.map((product) => (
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
    </Container>
  );
}
