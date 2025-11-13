import { Fragment } from "react";
import { Heading, StyledLink } from "../styles";

import { parseJson } from "lib/helpers";
import { FOOTER_KEYS } from "utils/constants";
import { getSetting } from "services/settings";
import { FooterLink } from "models/Setting.model";

export default async function CustomerCare() {
  const settings = await getSetting(FOOTER_KEYS.customerCare);
  if (!settings) return null;

  const links = parseJson<FooterLink[]>(settings.value);
  if (links.length === 0) return null;

  return (
    <Fragment>
      <Heading>Customer Care</Heading>

      <div>
        {links.map((item, ind) => (
          <StyledLink href={item.link} key={ind}>
            {item.name}
          </StyledLink>
        ))}
      </div>
    </Fragment>
  );
}
