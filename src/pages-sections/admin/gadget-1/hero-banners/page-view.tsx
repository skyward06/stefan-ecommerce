import Grid from "@mui/material/Grid";

import BannerOneForm from "./banner-1-form";
import BannerTwoForm from "./banner-2-form";
import BannerThreeForm from "./banner-3-form";
import BannerFourForm from "./banner-4-form";
import BannerFiveForm from "./banner-5-form";

import { HERO_BANNER_KEYS } from "utils/constants";
import { getSetting } from "services/settings";

export async function HeroBannersSettingPageView() {
  const [banner1, banner2, banner3, banner4, banner5] = await Promise.all([
    getSetting(HERO_BANNER_KEYS.banner1),
    getSetting(HERO_BANNER_KEYS.banner2),
    getSetting(HERO_BANNER_KEYS.banner3),
    getSetting(HERO_BANNER_KEYS.banner4),
    getSetting(HERO_BANNER_KEYS.banner5)
  ]);

  return (
    <div className="pt-2 pb-2">
      <Grid container spacing={3}>
        <Grid size={{ md: 6, xs: 12 }}>
          <BannerOneForm settings={banner1} />
        </Grid>

        <Grid size={{ md: 6, xs: 12 }}>
          <BannerTwoForm settings={banner2} />
        </Grid>

        <Grid size={{ md: 6, xs: 12 }}>
          <BannerThreeForm settings={banner3} />
        </Grid>

        <Grid size={{ md: 6, xs: 12 }}>
          <BannerFourForm settings={banner4} />
        </Grid>

        <Grid size={{ md: 6, xs: 12 }}>
          <BannerFiveForm settings={banner5} />
        </Grid>
      </Grid>
    </div>
  );
}
