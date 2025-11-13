"use client";

import { Fragment, PropsWithChildren, useState } from "react";
import Box from "@mui/material/Box";
import Badge from "@mui/material/Badge";
import { Theme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

import Home from "icons/Home";
import User2 from "icons/User2";
import CategoryOutlined from "icons/CategoryOutline";
import ShoppingBagOutlined from "icons/ShoppingBagOutlined";

import { iconStyle, StyledBox, StyledDrawer, StyledNavLink, Wrapper } from "./styles";

export default function MobileNavigationBar2({ children }: PropsWithChildren) {
  const [open, setOpen] = useState(false);
  const DOWN_900 = useMediaQuery((theme: Theme) => theme.breakpoints.down(900));

  const handleDrawerClose = () => setOpen(false);
  const handleDrawerToggle = () => setOpen((state) => !state);

  if (DOWN_900) {
    return (
      <Box position="relative" display="flex" flexDirection="column">
        <StyledDrawer open={open} anchor="left" onClose={handleDrawerClose}>
          {children}
        </StyledDrawer>

        <Wrapper>
          {list.map(({ Icon, title, href }) => {
            // LINK INNER CONTENTS
            const ICON = <Icon sx={iconStyle} fontSize="small" />;

            const CONTENT = (
              <Fragment>
                {title === "Cart" ? (
                  <Badge badgeContent={0} color="primary">
                    {ICON}
                  </Badge>
                ) : (
                  ICON
                )}

                {title}
              </Fragment>
            );

            return href ? (
              <StyledNavLink key={title} href={href}>
                {CONTENT}
              </StyledNavLink>
            ) : (
              <StyledBox key={title} onClick={handleDrawerToggle}>
                {CONTENT}
              </StyledBox>
            );
          })}
        </Wrapper>
      </Box>
    );
  }

  return null;
}

const list = [
  { title: "Home", Icon: Home, href: "/" },
  { title: "Category", Icon: CategoryOutlined },
  { title: "Cart", Icon: ShoppingBagOutlined, href: "/cart" },
  { title: "Account", Icon: User2, href: "/dashboard/profile" }
];
