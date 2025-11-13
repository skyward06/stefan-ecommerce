import { HeroSettingsPageView } from "pages-sections/admin/market-1/hero-settings/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({
    title: "Hero Settings",
    canonicalUrlRelative: "/admin/site-settings/hero"
  });
}

export default function HeroSettings() {
  return <HeroSettingsPageView />;
}
