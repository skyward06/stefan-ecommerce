"use client";

import Card from "@mui/material/Card";
import { styled } from "@mui/material/styles";

export const StyledCard = styled(Card)(({ theme }) => ({
  gap: 8,
  display: "flex",
  padding: "0.75rem",
  alignItems: "center",
  transition: "all 250ms ease-in-out",
  "&:hover": { boxShadow: theme.shadows[5] },
  [theme.breakpoints.down(375)]: { flexDirection: "column" },
}));

export const ImageContainer = styled("div")(({ theme }) => ({
  width: 52,
  height: 52,
  position: "relative",
  [theme.breakpoints.down(375)]: { width: "100%", height: "auto" },
}));
