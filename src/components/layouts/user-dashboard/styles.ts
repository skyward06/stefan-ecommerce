"use client";

import Link from "next/link";
import Card from "@mui/material/Card";
import { styled } from "@mui/material/styles";

export const MainContainer = styled(Card)(({ theme }) => ({
  paddingBottom: "1.5rem",
  [theme.breakpoints.down("md")]: {
    boxShadow: "none",
    overflowY: "auto",
    height: "calc(100vh - 64px)",
  },
  ".title": {
    fontSize: 12,
    fontWeight: 500,
    padding: "26px 30px 1rem",
    textTransform: "uppercase",
    color: theme.palette.grey[600],
  },
}));

const linkStyles = {
  gap: ".5rem",
  display: "flex",
  cursor: "pointer",
  alignItems: "center",
  borderLeft: "4px solid",
  paddingLeft: "1.5rem",
  paddingRight: "1.5rem",
  borderColor: "transparent",
  transition: "all 0.2s ease-in-out",
};

export const StyledLink = styled(Link, {
  shouldForwardProp: (prop) => prop !== "isActive",
})<{ isActive: boolean }>(({ theme, isActive }) => ({
  ...linkStyles,
  marginBottom: "1.25rem",
  "& span": { lineHeight: 1 },
  "& .nav-icon": { color: theme.palette.grey[600] },
  "&:hover": {
    color: theme.palette.primary.main,
    borderColor: theme.palette.primary.main,
    "& .nav-icon": { color: theme.palette.primary.main },
  },
  ...(isActive && {
    color: theme.palette.primary.main,
    borderColor: theme.palette.primary.main,
    "& .nav-icon": { color: theme.palette.primary.main },
  }),
}));

export const StyledButton = styled("button")(({ theme }) => ({
  all: "unset",
  ...linkStyles,
  "& span": { lineHeight: 1 },
  "& .nav-icon": { color: theme.palette.grey[600] },
  "&:hover": {
    color: theme.palette.primary.main,
    borderColor: theme.palette.primary.main,
    "& .nav-icon": { color: theme.palette.primary.main },
  },
}));
