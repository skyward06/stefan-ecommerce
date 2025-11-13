import Card from "@mui/material/Card";
import HeroForm from "./hero-form";
import { SETTINGS } from "utils/constants";
import { getSetting } from "services/settings";

export async function HeroSettingsPageView() {
  const settings = await getSetting(SETTINGS.hero);

  return (
    <div className="pt-2 pb-2">
      <Card className="p-1">
        <HeroForm settings={settings!} />
      </Card>
    </div>
  );
}
