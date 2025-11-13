import Grid from "@mui/material/Grid";

import BannerOneForm from "./banner-1-form";
import BannerTwoForm from "./banner-2-form";
import BannerThreeForm from "./banner-3-form";
import BannerFourForm from "./banner-4-form";

import { BANNER_KEYS } from "utils/constants";
import { getSetting } from "services/settings";

export async function WidgetBannersSettingPageView() {
  const [widgetBanner1, widgetBanner2, widgetBanner3, widgetBanner4] = await Promise.all([
    getSetting(BANNER_KEYS.widgetBanner1),
    getSetting(BANNER_KEYS.widgetBanner2),
    getSetting(BANNER_KEYS.widgetBanner3),
    getSetting(BANNER_KEYS.widgetBanner4)
  ]);

  return (
    <div className="pt-2 pb-2">
      <Grid container spacing={3}>
        <Grid size={{ md: 6, xs: 12 }}>
          <BannerOneForm settings={widgetBanner1} />
        </Grid>

        <Grid size={{ md: 6, xs: 12 }}>
          <BannerTwoForm settings={widgetBanner2} />
        </Grid>

        <Grid size={{ md: 6, xs: 12 }}>
          <BannerThreeForm settings={widgetBanner3} />
        </Grid>

        <Grid size={{ md: 6, xs: 12 }}>
          <BannerFourForm settings={widgetBanner4} />
        </Grid>
      </Grid>
    </div>
  );
}
