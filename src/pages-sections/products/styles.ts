"use client";

import Card from "@mui/material/Card";
import { styled } from "@mui/material/styles";

export const TopFiltersRoot = styled("div")(() => ({
  gap: "1rem",
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  marginBottom: "1rem",
  justifyContent: "space-between",
  ".right": {
    display: "flex",
    flexWrap: "wrap",
    columnGap: "1.5rem",
    alignItems: "center",
    ".sort-by": {
      gap: "1rem",
      flex: "1 1 0",
      display: "flex",
      alignItems: "center",
    },
    ".view-options": {
      display: "flex",
      alignItems: "center",
      marginBlock: "0.25rem",
    },
  },
}));

export const ProductCardRoot = styled(Card)(({ theme }) => ({
  width: "100%",
  overflow: "hidden",
  position: "relative",
  marginBottom: "1.25rem",
  display: "flex",
  alignItems: "center",
  flexDirection: "row",
  ".img-wrapper": {
    width: 150,
    flexShrink: 0,
    display: "flex",
    position: "relative",
    backgroundColor: theme.palette.grey[200],
  },
  ".content": {
    flex: 1,
    padding: "1rem",
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  ".price": {
    gap: 8,
    marginTop: 4,
    display: "flex",
    alignItems: "center",
    ".original": {
      fontSize: 12,
      fontWeight: 500,
      color: theme.palette.grey[600],
    },
  },
  [theme.breakpoints.down("sm")]: {
    "& .description": { display: "none" },
  },
}));
