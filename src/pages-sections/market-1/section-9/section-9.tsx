import Link from "next/link";
import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

import CategoryIcon from "icons/Category";
import LazyImage from "components/LazyImage";
import { SectionHeader } from "components/section-header";
import { ImageContainer, StyledCard } from "./styles";

import { getLatestCategories } from "services/categories";

export default async function Section9() {
  const categories = await getLatestCategories();
  if (!categories || categories.length === 0) return null;

  return (
    <Container className="mb-5">
      <SectionHeader title="Categories" icon={<CategoryIcon color="primary" />} />

      <Grid container spacing={3}>
        {categories.map((category) => (
          <Grid size={{ lg: 2, md: 3, sm: 4, xs: 6 }} key={category.id}>
            <Link href={`/products?category=${category.slug}`}>
              <StyledCard elevation={6}>
                {category.icon && (
                  <ImageContainer>
                    <LazyImage
                      fill
                      alt={category.name}
                      src={category.icon}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </ImageContainer>
                )}

                <Typography variant="h6">{category.name}</Typography>
              </StyledCard>
            </Link>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
