import Card from "@mui/material/Card";
import OffersForm from "./offers-form";
import { getSetting } from "services/settings";
import { SETTINGS } from "utils/constants";

export async function OffersPageView() {
  const settings = await getSetting(SETTINGS.offers);

  return (
    <div className="pt-2 pb-2">
      <Card className="p-1">
        <OffersForm settings={settings!} />
      </Card>
    </div>
  );
}
