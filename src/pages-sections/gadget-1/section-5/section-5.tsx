import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";

import BannerCard from "./banner-card";
import { BANNER_KEYS } from "utils/constants";
import { getSetting } from "services/settings";

export default async function Section5() {
  const [widgetBanner3, widgetBanner4] = await Promise.all([
    getSetting(BANNER_KEYS.widgetBanner3),
    getSetting(BANNER_KEYS.widgetBanner4)
  ]);

  return (
    <Container className="mt-4">
      <Grid container spacing={4}>
        <Grid size={{ md: 6, xs: 12 }}>
          {widgetBanner3 && <BannerCard value={widgetBanner3.value} />}
        </Grid>

        <Grid size={{ md: 6, xs: 12 }}>
          {widgetBanner4 && <BannerCard value={widgetBanner4.value} />}
        </Grid>
      </Grid>
    </Container>
  );
}
