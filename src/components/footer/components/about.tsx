import { Fragment } from "react";
import { Heading, StyledLink } from "../styles";

import { parseJson } from "lib/helpers";
import { FOOTER_KEYS } from "utils/constants";
import { getSetting } from "services/settings";
import { FooterLink } from "models/Setting.model";

export default async function About() {
  const settings = await getSetting(FOOTER_KEYS.about);
  if (!settings) return null;

  const aboutLinks = parseJson<FooterLink[]>(settings.value);
  if (aboutLinks.length === 0) return null;

  return (
    <Fragment>
      <Heading>About Us</Heading>

      <div>
        {aboutLinks.map((item, ind) => (
          <StyledLink href={item.link} key={ind}>
            {item.name}
          </StyledLink>
        ))}
      </div>
    </Fragment>
  );
}
