import Box from "@mui/material/Box";
import Container from "@mui/material/Container";

import { FlexBox } from "components/flex-box";
import { LeftContent } from "./left-content";
import { AccountPopover } from "./account-popover";
import { StyledToolBar, DashboardNavbarRoot } from "./styles";

export function DashboardNavbar() {
  return (
    <DashboardNavbarRoot position="sticky">
      <Container maxWidth="xl">
        <StyledToolBar disableGutters>
          {/* BROWSE WEBSITE & TOGGLE BUTTON */}
          <LeftContent />

          <Box flexGrow={1} />

          {/* PROFILE & NOTIFICATION BUTTONS AREA */}
          <FlexBox alignItems="center" gap={2}>
            <AccountPopover />
          </FlexBox>
        </StyledToolBar>
      </Container>
    </DashboardNavbarRoot>
  );
}
