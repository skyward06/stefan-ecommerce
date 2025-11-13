import { SocialLinksPageView } from "pages-sections/admin/social-links-settings/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({
    title: "Social Link Settings",
    canonicalUrlRelative: "/admin/site-settings/social-links"
  });
}

export default function SocialLinksSettings() {
  return <SocialLinksPageView />;
}
