import { type PropsWithChildren, useCallback, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import Box from "@mui/material/Box";
import Collapse from "@mui/material/Collapse";
import { styled } from "@mui/material/styles";

import { useLayout } from "../dashboard-layout-context";
import {
  BulletIcon,
  StyledText,
  NavItemButton,
  ListIconWrapper,
  ChevronRightIcon
} from "./styles";

// STYLED COMPONENT
const NavExpandRoot = styled("div", {
  shouldForwardProp: (prop) => prop !== "level"
})<{ level: number }>(({ level }) => ({
  marginInlineStart: `${level * 16}px`,
  "& .expansion-panel": {
    overflow: "hidden",
    "& .expansion-panel": { paddingLeft: 8 }
  }
}));

interface Props extends PropsWithChildren {
  item: any;
  level?: number;
}

export function SidebarAccordion({ item, children, level = 0 }: Props) {
  const { name, icon, iconText } = item;

  const { COMPACT } = useLayout();
  const pathname = usePathname();
  const [hasActive, setHasActive] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const handleClick = useCallback(() => setCollapsed((state) => !state), []);

  const hasActiveChild = useMemo(() => {
    const checkActive = (currentItem: any) => {
      if (currentItem.path === pathname) return true;
      if (currentItem.children) return currentItem.children.some(checkActive);
      return false;
    };

    return checkActive(item);
  }, [item, pathname]);

  useEffect(() => {
    setHasActive(hasActiveChild);
    setCollapsed(hasActiveChild);
  }, [hasActiveChild]);

  return (
    <NavExpandRoot level={level} className="subMenu">
      <NavItemButton
        active={hasActive}
        onClick={handleClick}
        sx={{ justifyContent: "space-between" }}
      >
        <Box display="flex" alignItems="center">
          {icon && (
            <ListIconWrapper>
              <item.icon />
            </ListIconWrapper>
          )}

          {iconText && <BulletIcon active={hasActive} />}

          <StyledText compact={COMPACT}>{name}</StyledText>
        </Box>

        <ChevronRightIcon color="disabled" compact={COMPACT} collapsed={collapsed} />
      </NavItemButton>

      <Collapse in={collapsed} unmountOnExit>
        <div className="expansion-panel">{children}</div>
      </Collapse>
    </NavExpandRoot>
  );
}
