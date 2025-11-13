import { Fragment } from "react";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Heading } from "../styles";

import { parseJson } from "lib/helpers";
import { FOOTER_KEYS } from "utils/constants";
import { getSetting } from "services/settings";
import { ContactSetting } from "models/Setting.model";

export default async function Contact() {
  const settings = await getSetting(FOOTER_KEYS.contact);
  if (!settings) return null;

  const { email, phone, address } = parseJson<ContactSetting>(settings.value);

  return (
    <Fragment>
      <Heading>Contact Us</Heading>

      <Stack spacing={1} color="grey.500">
        {address && <Typography variant="body1">{address}</Typography>}
        {email && <Typography variant="body1">Email: {email}</Typography>}
        {phone && <Typography variant="body1">Phone: {phone}</Typography>}
      </Stack>
    </Fragment>
  );
}
