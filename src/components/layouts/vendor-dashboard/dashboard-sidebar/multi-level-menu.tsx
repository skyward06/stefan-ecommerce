import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";

import Box from "@mui/material/Box";
import Session from "icons/duotone/Session";
import { SidebarAccordion } from "./sidebar-accordion";
import { useLayout } from "../dashboard-layout-context";
import { navigation } from "../dashboard-navigation";
import {
  ListLabel,
  StyledText,
  BulletIcon,
  ExternalLink,
  NavItemButton,
  ListIconWrapper
} from "./styles";

export function MultiLevelMenu() {
  const pathname = usePathname();
  const { data } = useSession();

  const { COMPACT, TOP_HEADER_AREA, handleCloseMobileSidebar } = useLayout();

  const activeRoute = (path: string) => pathname === path;

  const renderLevels = (data: any, level = 0) => {
    return data.map((item: any, index: number) => {
      if (item.type === "label") {
        return (
          <ListLabel key={index} compact={COMPACT}>
            {item.label}
          </ListLabel>
        );
      }

      if (item.children) {
        return (
          <SidebarAccordion level={level} key={index} item={item}>
            {renderLevels(item.children, level + 1)}
          </SidebarAccordion>
        );
      }

      if (item.type === "extLink") {
        return (
          <ExternalLink
            key={index}
            href={item.path}
            rel="noopener noreferrer"
            target="_blank"
          >
            <NavItemButton key={item.name} name="child" active={false}>
              {item.icon ? (
                <ListIconWrapper>
                  <item.icon />
                </ListIconWrapper>
              ) : (
                <span className="item-icon icon-text">{item.iconText}</span>
              )}

              <StyledText compact={COMPACT}>{item.name}</StyledText>
            </NavItemButton>
          </ExternalLink>
        );
      }

      return (
        <Link href={item.path} key={index} onClick={handleCloseMobileSidebar}>
          <NavItemButton className="navItem" active={activeRoute(item.path)}>
            {item?.icon ? (
              <ListIconWrapper>
                <item.icon />
              </ListIconWrapper>
            ) : (
              <BulletIcon active={activeRoute(item.path)} />
            )}

            <StyledText compact={COMPACT}>{item.name}</StyledText>
          </NavItemButton>
        </Link>
      );
    });
  };

  return (
    <Box
      sx={{
        height: "100%",
        overflowX: "hidden",
        paddingInline: "1rem",
        scrollbarWidth: "thin",
        maxHeight: `calc(100vh - ${TOP_HEADER_AREA}px)`
      }}
    >
      {/* RENDER MENUS */}
      {renderLevels(navigation.admin)}

      {/* LOGOUT BUTTON */}
      <NavItemButton className="navItem" active={false} onClick={() => signOut()}>
        <ListIconWrapper>
          <Session />
        </ListIconWrapper>

        <StyledText compact={COMPACT}>Logout</StyledText>
      </NavItemButton>
    </Box>
  );
}
