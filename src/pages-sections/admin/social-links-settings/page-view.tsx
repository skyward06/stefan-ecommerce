import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";

import SocialLinksForm from "./social-links-form";
import { getSocialLinks } from "services/social-links";

export async function SocialLinksPageView() {
  const socialLinks = await getSocialLinks();

  const reshapeLinks = socialLinks.reduce(
    (prev, curr) => ({ ...prev, [curr.name]: curr.url }),
    {}
  );

  return (
    <div className="pt-2 pb-2">
      <Card className="p-1">
        <Typography variant="h4" sx={{ mb: 4 }}>
          Social Links
        </Typography>

        <SocialLinksForm socialLinks={reshapeLinks} />
      </Card>
    </div>
  );
}
