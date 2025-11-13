import Card from "@mui/material/Card";
import Container from "@mui/material/Container";

import { TopbarSettingsForm } from "./settings-form";
import { SETTINGS } from "utils/constants";
import { getSetting } from "services/settings";

export async function TopbarSettingsPageView() {
  const settings = await getSetting(SETTINGS.topbar);

  return (
    <Container maxWidth="md" className="pt-2 pb-2">
      <Card className="p-1">
        <TopbarSettingsForm settings={settings} />
      </Card>
    </Container>
  );
}
