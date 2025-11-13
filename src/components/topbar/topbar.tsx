import Link from "next/link";
import { Suspense } from "react";
import Divider from "@mui/material/Divider";

import Username from "./username";
import { StyledChip, StyledContainer, StyledRoot } from "./styles";

import { parseJson } from "lib/helpers";
import { SETTINGS } from "utils/constants";
import { getSetting } from "services/settings";
import { TopbarSetting } from "models/Setting.model";

export default async function Topbar() {
  const settings = await getSetting(SETTINGS.topbar);
  if (!settings) return null;

  const { badgeText, helpline, showBadge, linkText, linkUrl } = parseJson<TopbarSetting>(
    settings.value
  );

  return (
    <StyledRoot>
      <StyledContainer>
        <div className="left-content">
          {showBadge && <StyledChip label={badgeText} size="small" />}
          {helpline && <span>{helpline}</span>}
        </div>

        <div className="right-content">
          <Suspense>
            <Username />
          </Suspense>

          {linkText && (
            <>
              <Divider flexItem orientation="vertical" />
              <Link href={linkUrl || "/"}>{linkText}</Link>
            </>
          )}
        </div>
      </StyledContainer>
    </StyledRoot>
  );
}
