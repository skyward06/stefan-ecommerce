import { BottomBannerSettingPageView } from "pages-sections/admin/gadget-1/bottom-banner/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({ title: "Bottom Banner Settings" });
}

export default function BottomBannerSetting() {
  return <BottomBannerSettingPageView />;
}
