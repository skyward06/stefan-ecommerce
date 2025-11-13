"use client";

import Card from "@mui/material/Card";
import { styled } from "@mui/material/styles";

export const StyledCard = styled(Card)(({ theme }) => ({
  width: 500,
  padding: "2rem 3rem",
  [theme.breakpoints.down("sm")]: { width: "100%" },
  ".divider": { marginBlock: "1.5rem" },
  ".agreement": { marginTop: 12, marginBottom: 24 },
  ".google-btn": { backgroundColor: theme.palette.grey[100] }
}));
