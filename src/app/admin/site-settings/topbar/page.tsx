import { TopbarSettingsPageView } from "pages-sections/admin/topbar-settings/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({ title: "Topbar Settings" });
}

export default function TopbarSettings() {
  return <TopbarSettingsPageView />;
}
