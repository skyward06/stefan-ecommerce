import IconButton from "@mui/material/IconButton";
import type { SvgIconComponent } from "@mui/icons-material";
import FlexBox from "components/flex-box/flex-box";

import Twitter from "icons/Twitter";
import Youtube from "icons/Youtube";
import Facebook from "icons/Facebook";
import Instagram from "icons/Instagram";

import { getSocialLinks } from "services/social-links";

interface Links {
  twitter: string;
  youtube: string;
  facebook: string;
  instagram: string;
}

export default async function SocialLinks() {
  const links = await getSocialLinks();
  if (!links || !links.length) return null;

  const reshapeLinks = links.reduce(
    (acc, item) => ({ ...acc, [item.name]: item.url }),
    {} as Links
  );

  const { facebook, instagram, twitter, youtube } = reshapeLinks;

  return (
    <FlexBox className="flex" mt={2}>
      <Item Icon={Facebook} url={facebook} />
      <Item Icon={Twitter} url={twitter} />
      <Item Icon={Youtube} url={youtube} />
      <Item Icon={Instagram} url={instagram} />
    </FlexBox>
  );
}

const styles = {
  margin: 0.5,
  fontSize: 12,
  color: "white",
  padding: "10px",
  backgroundColor: "rgba(0,0,0,0.2)"
};

function Item({ Icon, url }: { Icon: SvgIconComponent; url: string }) {
  if (!url) return null;

  return (
    <a href={url} target="_blank" rel="noreferrer noopenner">
      <IconButton sx={styles}>
        <Icon fontSize="inherit" color="inherit" />
      </IconButton>
    </a>
  );
}
