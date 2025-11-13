import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";

import Card from "./card";
import CardTwo from "./card-2";

import { HERO_BANNER_KEYS } from "utils/constants";
import { getSetting } from "services/settings";

export default async function Section1() {
  const [banner1, banner2, banner3, banner4, banner5] = await Promise.all([
    getSetting(HERO_BANNER_KEYS.banner1),
    getSetting(HERO_BANNER_KEYS.banner2),
    getSetting(HERO_BANNER_KEYS.banner3),
    getSetting(HERO_BANNER_KEYS.banner4),
    getSetting(HERO_BANNER_KEYS.banner5)
  ]);

  return (
    <div className="mt-2">
      <Container>
        <Grid container spacing={3}>
          {banner1 && (
            <Grid size={{ md: 6, xs: 12 }}>
              <Card value={banner1.value} />
            </Grid>
          )}

          {banner2 && (
            <Grid size={{ md: 6, xs: 12 }}>
              <Card badgeColor="info" value={banner2.value} />
            </Grid>
          )}

          {banner3 && (
            <Grid size={{ md: 3, xs: 12 }}>
              <CardTwo value={banner3.value} />
            </Grid>
          )}

          {banner4 && (
            <Grid size={{ md: 6, xs: 12 }}>
              <Card badgeColor="success" value={banner4.value} />
            </Grid>
          )}

          {banner5 && (
            <Grid size={{ md: 3, xs: 12 }}>
              <CardTwo value={banner5.value} />
            </Grid>
          )}
        </Grid>
      </Container>
    </div>
  );
}
