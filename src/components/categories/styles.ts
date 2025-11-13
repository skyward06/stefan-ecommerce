"use client";

import Card from "@mui/material/Card";
import { styled } from "@mui/material/styles";

export const StyledRoot = styled("div")(({ theme }) => ({
  left: 0,
  zIndex: 98,
  right: "auto",
  borderRadius: 8,
  padding: "0.5rem 0",
  position: "absolute",
  transformOrigin: "top",
  top: "calc(100% + 0.7rem)",
  boxShadow: theme.shadows[5],
  backgroundColor: theme.palette.background.paper
}));

export const ListItemWrapper = styled("div")(({ theme }) => ({
  position: "relative",
  "& .category-dropdown-link": {
    height: 40,
    minWidth: 250,
    display: "flex",
    cursor: "pointer",
    whiteSpace: "pre",
    padding: "0px 1rem",
    alignItems: "center",
    transition: "all 300ms ease-in-out",
    ".title": { flexGrow: 1 }
  },
  ":hover": {
    color: theme.palette.primary.main,
    background: theme.palette.action.hover,
    "& > .mega-menu": { display: "block" },
    "& > a .caret-icon": { color: theme.palette.primary.main }
  },
  ".mega-menu": {
    top: 0,
    paddingLeft: "1rem",
    zIndex: 99,
    left: "100%",
    right: "auto",
    display: "none",
    position: "absolute"
  },
  ".caret-icon": {
    fontSize: "1rem",
    color: theme.palette.grey[600],
    ":dir(rtl)": { rotate: "180deg" }
  }
}));

export const SubCategoriesRoot = styled(Card)(() => ({
  // marginLeft: "1rem",
  paddingBlock: "0.5rem"
}));
