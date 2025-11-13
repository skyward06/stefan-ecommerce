import { NavigationSettingsPageView } from "pages-sections/admin/navigation-settings/page-view";
import { constructMetadata } from "lib/metadata";
import { HEADER_KEYS } from "utils/constants";
import { getSetting } from "services/settings";

export async function generateMetadata() {
  return constructMetadata({
    title: "Header Navigation Settings",
    canonicalUrlRelative: "/admin/site-settings/navigation"
  });
}

export default async function HeaderNavigationSettings() {
  const data = await getSetting(HEADER_KEYS.navigation);

  if (!data) {
    return <div className="mt-3">No data found</div>;
  }

  return <NavigationSettingsPageView id={data.id} data={data.value} />;
}
