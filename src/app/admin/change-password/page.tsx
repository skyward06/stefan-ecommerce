import { ChangePasswordPageView } from "pages-sections/admin/change-password/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({
    title: "Change Password",
    canonicalUrlRelative: "/admin/change-password"
  });
}

export default function ChangePassword() {
  return <ChangePasswordPageView />;
}
