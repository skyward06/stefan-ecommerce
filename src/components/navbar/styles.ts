"use client";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import Container from "@mui/material/Container";
import { NavLink } from "components/nav-link";

export const NavBarWrapper = styled(Card)(({ theme }) => ({
  height: "60px",
  display: "block",
  overflow: "unset",
  borderRadius: "0px",
  position: "relative",
  borderBottom: `1px solid ${theme.palette.grey[200]}`,
  [theme.breakpoints.down(1150)]: { display: "none" }
}));

export const InnerContainer = styled(Container)(() => ({
  height: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between"
}));

export const NavRootItem = styled(NavLink)(() => ({
  fontWeight: 500,
  lineHeight: 1.4,
  cursor: "pointer"
}));

export const NavItemList = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  position: "relative",
  flexDirection: "column",
  ":hover > .child-nav-list": { display: "block" },
  ".nav-item": {
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(0.3),
    fontWeight: 500,
    cursor: "pointer",
    transition: "color 150ms ease-in-out",
    "&:hover": { color: theme.palette.primary.main },
    ".icon": { color: theme.palette.grey[500], fontSize: "1.1rem" }
  },
  ".child-nav-list": {
    zIndex: 5,
    left: "50%",
    top: "100%",
    display: "none",
    position: "absolute",
    transform: "translate(-50%, 0%)",
    ".card": {
      minWidth: 120,
      overflow: "unset",
      marginTop: theme.spacing(1),
      paddingBlock: theme.spacing(0.5)
    }
  }
}));

export const CategoryMenuRoot = styled("div", {
  shouldForwardProp: (prop) => prop !== "open"
})<{ open: boolean }>(({ open, theme: { direction } }) => ({
  cursor: "pointer",
  position: "relative",
  "& .dropdown-icon": {
    transition: "all 250ms ease-in-out",
    transform: `rotate(${open ? (direction === "rtl" ? "-90deg" : "90deg") : "0deg"})`
  },
  "& .categories": {
    zIndex: 100,
    position: "relative",
    transition: "all 250ms ease-in-out",
    transform: open ? "scaleY(1)" : "scaleY(0)"
  }
}));

export const CategoryMenuButton = styled(Button)(({ theme }) => ({
  width: 250,
  backgroundColor: theme.palette.grey[100],
  ".prefix": {
    gap: 8,
    flex: 1,
    display: "flex",
    alignItems: "center",
    color: theme.palette.grey[800],
    ".icon": { color: theme.palette.primary.main }
  },
  ".dropdown-icon": {
    fontSize: "1rem",
    color: theme.palette.grey[600],
    ...(theme.direction === "rtl" && { rotate: "180deg" })
  }
}));
