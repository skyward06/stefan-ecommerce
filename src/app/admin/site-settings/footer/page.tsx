import { FooterSettingPageView } from "pages-sections/admin/footer-settings/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({
    title: "Footer Settings",
    canonicalUrlRelative: "/admin/site-settings/footer"
  });
}

export default function FooterSettings() {
  return <FooterSettingPageView />;
}
