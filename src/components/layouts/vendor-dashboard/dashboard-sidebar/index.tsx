"use client";

import Image from "next/image";
import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import useMediaQuery from "@mui/material/useMediaQuery";
import { FlexBetween } from "components/flex-box";

import LayoutDrawer from "../../layout-drawer";
import { MultiLevelMenu } from "./multi-level-menu";
import { useLayout } from "../dashboard-layout-context";

import { SidebarWrapper, ChevronLeftIcon } from "./styles";
import { GeneralSetting } from "models/Setting.model";

interface Props {
  setting: GeneralSetting;
}

export function DashboardSidebar({ setting }: Props) {
  const {
    COMPACT,
    TOP_HEADER_AREA,
    sidebarCompact,
    showMobileSideBar,
    handleSidebarHover,
    handleCloseMobileSidebar,
    handleSidebarCompactToggle
  } = useLayout();

  const downLg = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  const logo = setting?.logo;
  const siteName = setting?.siteName || "Site Logo";

  if (downLg) {
    return (
      <LayoutDrawer open={showMobileSideBar} onClose={handleCloseMobileSidebar}>
        {logo && (
          <Box display="flex" p={2} ml={1}>
            <Image width={100} height={45} src={logo} alt={siteName} />
          </Box>
        )}

        <MultiLevelMenu />
      </LayoutDrawer>
    );
  }

  return (
    <SidebarWrapper
      compact={sidebarCompact}
      onMouseEnter={() => handleSidebarHover(true)}
      onMouseLeave={() => sidebarCompact && handleSidebarHover(false)}
    >
      {/* SIDEBAR TOP LOGO SECTION */}
      <FlexBetween
        p={2}
        maxHeight={TOP_HEADER_AREA}
        justifyContent={COMPACT ? "center" : "space-between"}
      >
        <Avatar
          src={logo}
          alt={siteName}
          sx={{ width: "auto", borderRadius: 0, marginLeft: COMPACT ? 0 : 1 }}
        />

        <ChevronLeftIcon
          color="disabled"
          compact={COMPACT}
          onClick={handleSidebarCompactToggle}
          sidebar_compact={sidebarCompact}
        />
      </FlexBetween>

      {/* SIDEBAR NAVIGATION SECTION */}
      <MultiLevelMenu />
    </SidebarWrapper>
  );
}
