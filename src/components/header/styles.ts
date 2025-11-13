"use client";

import Container from "@mui/material/Container";
import { styled } from "@mui/material/styles";
// CONSTANT VARIABLES
import { LAYOUT } from "utils/constants";

export const StyledRoot = styled("div")(({ theme }) => ({
  zIndex: 3,
  position: "relative",
  height: LAYOUT.headerHeight,
  transition: "height 250ms ease-in-out",
  background: theme.palette.background.paper,
  [theme.breakpoints.down("sm")]: {
    height: LAYOUT.mobileHeaderHeight,
  },

  "& .icon": { color: theme.palette.grey[600] },
}));

export const StyledContainer = styled(Container)(({ theme }) => ({
  height: "100%",
  "& > div": {
    gap: 2,
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  "& .mobile-header": { display: "none" },
  [theme.breakpoints.down(1150)]: {
    "& .mobile-header": { display: "flex" },
    "& .main-header": { display: "none" },
  },
}));

export const MobileStyled = styled("div")(({ theme }) => ({
  width: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  ".left-content": { flex: 1 },
  ".right-content": {
    flex: 1,
    display: "flex",
    justifyContent: "flex-end",
    ".icon": { color: theme.palette.grey[600] },
  },
}));

export const MobileDrawerRoot = styled("div")(({ theme }) => ({
  width: 280,
  height: "100%",
  position: "relative",
  "& .content": {
    margin: "auto",
    height: "100%",
    position: "relative",
    padding: "4rem 2.5rem",
  },
  "& .close-icon": {
    top: 15,
    right: 15,
    position: "absolute",
  },
}));
