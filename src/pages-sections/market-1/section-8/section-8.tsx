import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";
import LazyImage from "components/LazyImage";

import { parseJson } from "lib/helpers";
import { SETTINGS } from "utils/constants";
import { getSetting } from "services/settings";
import { Offers } from "models/Setting.model";

export default async function Section8() {
  const setting = await getSetting(SETTINGS.offers);
  if (!setting) return null;

  const { offer1, offer2 } = parseJson<Offers>(setting.value);

  return (
    <Container className="mb-5">
      <Grid container spacing={3}>
        {offer1 && (
          <Grid size={{ md: 4, xs: 12 }}>
            <Box borderRadius={2} overflow="hidden" display="flex">
              <LazyImage width={385} height={342} alt="banner" src={offer1} />
            </Box>
          </Grid>
        )}

        {offer2 && (
          <Grid size={{ md: 8, xs: 12 }}>
            <Box borderRadius={2} overflow="hidden" display="flex">
              <LazyImage width={790} height={342} alt="banner" src={offer2} />
            </Box>
          </Grid>
        )}
      </Grid>
    </Container>
  );
}
