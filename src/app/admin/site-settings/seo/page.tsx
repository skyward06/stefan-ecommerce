import { SeoSettingsPageView } from "pages-sections/admin/seo-settings/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({
    title: "SEO Settings",
    canonicalUrlRelative: "/admin/site-settings/seo"
  });
}

export default function SeoSettings() {
  return <SeoSettingsPageView />;
}
