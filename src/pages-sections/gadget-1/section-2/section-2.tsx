import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";

import CategoryCard from "./category-card";
import { Title } from "./styles";

import { COLLECTION_KEYS } from "utils/constants";
import { getCategoryCollection } from "services/collection";

export default async function Section2() {
  const collection = await getCategoryCollection(COLLECTION_KEYS.featuredCategories);
  if (!collection || !collection.categories.length) return null;

  const categories = collection.categories.map((item) => ({
    id: item.id,
    name: item.name,
    icon: item.icon,
    slug: item.slug,
    totalProduct: item._count.products
  }));

  return (
    <Container className="mt-4">
      <Title>{collection.name}</Title>

      <Grid container spacing={3}>
        {categories.map(({ icon, name, totalProduct, id, slug }) => (
          <Grid size={{ xl: 1.5, md: 3, sm: 4, xs: 6 }} key={id}>
            <CategoryCard
              slug={slug}
              name={name}
              icon={icon!}
              totalProduct={totalProduct}
            />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
