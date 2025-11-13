import Card from "@mui/material/Card";
import Container from "@mui/material/Container";

import SeoForm from "./seo-form";
import { SETTINGS } from "utils/constants";
import { getSetting } from "services/settings";

export async function SeoSettingsPageView() {
  const seoSettings = await getSetting(SETTINGS.seo);

  return (
    <Container maxWidth="md" className="pt-2 pb-2">
      <Card className="p-1">
        <SeoForm settings={seoSettings} />
      </Card>
    </Container>
  );
}
