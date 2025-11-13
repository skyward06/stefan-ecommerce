import { Suspense } from "react";
import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";

import BannerOne from "./banner-1";
import BannerTwo from "./banner-2";

export default function Section3() {
  return (
    <Container className="mt-4">
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Suspense>
            <BannerOne />
          </Suspense>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Suspense>
            <BannerTwo />
          </Suspense>
        </Grid>
      </Grid>
    </Container>
  );
}
