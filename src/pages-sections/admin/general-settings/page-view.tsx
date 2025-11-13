import Card from "@mui/material/Card";
import Container from "@mui/material/Container";

import { GeneralSettingsForm } from "./general-settings-form";
import { getGeneralSetting } from "services/settings";

export async function GeneralSettingsPageView() {
  const settings = await getGeneralSetting();

  return (
    <Container maxWidth="md" className="pt-2 pb-2">
      <Card className="p-1">
        <GeneralSettingsForm settings={settings} />
      </Card>
    </Container>
  );
}
