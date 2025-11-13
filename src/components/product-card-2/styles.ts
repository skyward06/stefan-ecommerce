"use client";

import { styled } from "@mui/material/styles";

export const ContentWrapper = styled("div")(({ theme }) => ({
  marginTop: "1rem",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  ".title": { marginBottom: ".25rem" },
  ".price": {
    mt: 4,
    gap: 8,
    display: "flex",
    alignItems: "center",
    ".original": {
      fontSize: 12,
      fontWeight: 500,
      color: theme.palette.grey[600]
    }
  },
  ".rating-wrapper": {
    gap: 8,
    display: "flex",
    alignItems: "center"
  }
}));

export const ImageContainer = styled("div")(({ theme }) => ({
  display: "flex",
  borderRadius: 12,
  overflow: "hidden",
  position: "relative",
  backgroundColor: theme.palette.grey[100],
  "&:hover:after": { opacity: 0.3 },
  "&:after": {
    inset: 0,
    zIndex: 1,
    opacity: 0,
    content: '""',
    width: "100%",
    height: "100%",
    position: "absolute",
    transition: "all 250ms ease-in-out",
    backgroundColor: theme.palette.action.active
  }
}));
