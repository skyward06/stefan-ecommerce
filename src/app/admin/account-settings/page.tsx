import { AccountSettingsPageView } from "pages-sections/admin/account-settings/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({
    title: "Account Settings",
    canonicalUrlRelative: "/admin/account-settings"
  });
}

export default function AccountSettings() {
  return <AccountSettingsPageView />;
}
