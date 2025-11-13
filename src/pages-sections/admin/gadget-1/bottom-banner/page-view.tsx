import Card from "@mui/material/Card";
import BannerForm from "./banner-form";
import { BANNER_KEYS } from "utils/constants";
import { getSetting } from "services/settings";

export async function BottomBannerSettingPageView() {
  const settings = await getSetting(BANNER_KEYS.bottomBanner);

  return (
    <div className="pt-2 pb-2">
      <Card className="p-1">
        <BannerForm settings={settings} />
      </Card>
    </div>
  );
}
