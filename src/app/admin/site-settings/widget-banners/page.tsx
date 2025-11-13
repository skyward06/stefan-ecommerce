import { constructMetadata } from "lib/metadata";
import { WidgetBannersSettingPageView } from "pages-sections/admin/gadget-1/widget-banners/page-view";

export async function generateMetadata() {
  return constructMetadata({ title: "Widget Banners Settings" });
}

export default function WidgetBannersSetting() {
  return <WidgetBannersSettingPageView />;
}
