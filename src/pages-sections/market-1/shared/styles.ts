"use client";

import Card from "@mui/material/Card";
import { styled } from "@mui/material/styles";

// STYLED COMPONENT
export const StyledCard = styled(Card)(({ theme }) => ({
  width: 250,
  gap: "1rem",
  height: "100%",
  display: "flex",
  padding: "1.25rem",
  borderRadius: "10px",
  flexDirection: "column",
  [theme.breakpoints.down("md")]: { display: "none" },
  ".brand-item": {
    gap: "1rem",
    display: "flex",
    borderRadius: 8,
    alignItems: "center",
    padding: "0.75rem 1rem",
    backgroundColor: theme.palette.grey[100],
    ".img-wrapper": {
      width: 25,
      height: 25,
      position: "relative",
      "& img": { objectFit: "contain" },
    },
  },
}));
