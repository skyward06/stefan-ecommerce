import Container from "@mui/material/Container";

import { NavLinkTwo } from "components/nav-link";
import { StyledCard } from "./styles";

import { parseJson } from "lib/helpers";
import { BANNER_KEYS } from "utils/constants";
import { getSetting } from "services/settings";
import { BannerSetting } from "models/Setting.model";

export default async function Section6() {
  const setting = await getSetting(BANNER_KEYS.bottomBanner);
  if (!setting) return null;

  const values = parseJson<BannerSetting>(setting.value);

  return (
    <Container className="mt-4 mb-4">
      <StyledCard imageUrl={values.image}>
        <div className="content">
          <h2 className="title">{values.title}</h2>
          <p className="description">{values.description}</p>
          {values.linkText && <NavLinkTwo title={values.linkText} url={values.link} />}
        </div>
      </StyledCard>
    </Container>
  );
}
