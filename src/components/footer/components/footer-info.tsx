import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import Typography from "@mui/material/Typography";

import { parseJson } from "lib/helpers";
import { FOOTER_KEYS } from "utils/constants";
import { getSetting } from "services/settings";

interface FooterInfo {
  logo: string;
  description: string;
}

const styles = {
  mt: 1,
  maxWidth: 450,
  color: "grey.500"
};

export default async function FooterInfo() {
  const settings = await getSetting(FOOTER_KEYS.footerInfo);
  if (!settings) return null;

  const { logo, description } = parseJson<FooterInfo>(settings.value);

  return (
    <Fragment>
      {logo && (
        <Link href="/">
          <Image
            alt="Bazaar"
            width={105}
            height={50}
            loading="lazy"
            src={logo}
            sizes="(max-width: 768px) 80px, 105px"
            style={{ height: "auto", objectFit: "contain" }}
          />
        </Link>
      )}

      {description && (
        <Typography variant="body1" sx={styles}>
          {description}
        </Typography>
      )}
    </Fragment>
  );
}
