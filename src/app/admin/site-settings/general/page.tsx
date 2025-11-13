import { GeneralSettingsPageView } from "pages-sections/admin/general-settings/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({ title: "General Site Settings" });
}

export default function GeneralSiteSettings() {
  return <GeneralSettingsPageView />;
}
