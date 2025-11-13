import { Suspense } from "react";
import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";

import TopRatings from "./top-ratings";
import FeatureBrands from "./feature-brands";

export default function Section4() {
  return (
    <Container className="mb-4">
      <Grid container spacing={4}>
        <Suspense>
          <TopRatings />
        </Suspense>

        <Suspense>
          <FeatureBrands />
        </Suspense>
      </Grid>
    </Container>
  );
}
