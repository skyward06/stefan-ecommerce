import Card from "@mui/material/Card";

import About from "./components/about";
import Contact from "./components/contact";
import FooterInfo from "./components/footer-info";
import CustomerCare from "./components/customer-care";

import { getSetting } from "services/settings";
import { FOOTER_KEYS } from "utils/constants";

export async function FooterSettingPageView() {
  const aboutSettings = await getSetting(FOOTER_KEYS.about);
  const contactSettings = await getSetting(FOOTER_KEYS.contact);
  const footerInfoSettings = await getSetting(FOOTER_KEYS.footerInfo);
  const customerCareSettings = await getSetting(FOOTER_KEYS.customerCare);

  return (
    <div className="pt-2 pb-2">
      <Card className="p-1">
        <FooterInfo settings={footerInfoSettings!} />
      </Card>

      <Card className="p-1 mt-2">
        <About settings={aboutSettings!} />
      </Card>

      <Card className="p-1 mt-2">
        <CustomerCare settings={customerCareSettings!} />
      </Card>

      <Card className="p-1 mt-2">
        <Contact settings={contactSettings!} />
      </Card>
    </div>
  );
}
