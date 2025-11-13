import { constructMetadata } from "lib/metadata";
import { HeroBannersSettingPageView } from "pages-sections/admin/gadget-1/hero-banners/page-view";

export async function generateMetadata() {
  return constructMetadata({ title: "Hero Banners Settings" });
}

export default function HeroBannersSetting() {
  return <HeroBannersSettingPageView />;
}
