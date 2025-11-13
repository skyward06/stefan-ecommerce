"use client";

import Card from "@mui/material/Card";
import { styled } from "@mui/material/styles";

export const Wrapper = styled(Card)(({ theme }) => ({
  display: "flex",
  overflow: "hidden",

  // alignItems: "center",
  position: "relative",
  borderRadius: "10px",
  marginBottom: "1.5rem",
  boxShadow: theme.shadows[6],
  "@media only screen and (max-width: 425px)": {
    flexWrap: "wrap",
    ".image-container": { display: "none" },
  },
  ".content": {
    width: "100%",
    rowGap: "1rem",
    padding: "1rem",
    display: "flex",
    flexDirection: "column",
  },
  ".btn-group": {
    gap: "1rem",
    display: "flex",
    alignItems: "center",
  },
  ".price": {
    gap: ".5rem",
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
  },
  ".image-container": {
    width: "200px",
    display: "flex",
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    img: { objectFit: "contain" },
  },
}));

export const SummaryRoot = styled(Card)(() => ({
  padding: "1.5rem",
  ".title": { marginBottom: "1rem" },
  ".checkout-btn": { marginTop: "1.5rem" },
  ".list-item": {
    display: "flex",
    alignItems: "center",
    marginBottom: ".75rem",
    justifyContent: "space-between",
    ".price": { fontWeight: 500 },
  },
}));
