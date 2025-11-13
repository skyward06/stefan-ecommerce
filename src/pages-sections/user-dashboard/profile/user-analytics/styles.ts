"use client";

import Card from "@mui/material/Card";
import { styled } from "@mui/material/styles";

export const ProfileCard = styled(Card)({
  gap: 16,
  height: "100%",
  display: "flex",
  alignItems: "center",
  padding: "1rem 1.5rem",
  ".avatar": { height: 60, width: 60 },
});

export const ProfileAnalyticsCard = styled(Card)(({ theme }) => ({
  height: "100%",
  display: "flex",
  alignItems: "center",
  flexDirection: "column",
  padding: "1rem 1.25rem",
  ".title": {
    fontSize: 13,
    textAlign: "center",
    color: theme.palette.grey[600],
  },
}));
