"use client";

import Card from "@mui/material/Card";
import { styled } from "@mui/material/styles";

export const StyledRoot = styled(Card)(({ theme }) => ({
  marginTop: 24,
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  padding: "0.75rem 1.5rem",
  justifyContent: "space-between",
  [theme.breakpoints.down("sm")]: {
    alignItems: "start",
    flexDirection: "column",
    justifyContent: "flex-start",
  },
}));
