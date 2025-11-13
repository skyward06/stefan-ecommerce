"use client";

import Card from "@mui/material/Card";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";

export const Wrapper = styled(Card)(({ theme }) => ({
  margin: "auto",
  padding: "3rem",
  maxWidth: "630px",
  textAlign: "center",
  h1: { marginTop: "1.5rem", lineHeight: 1.1, fontSize: 30, fontWeight: 600 },
  p: { color: theme.palette.grey[800], marginTop: "0.3rem" },
}));

export const StyledButton = styled(Button)({
  marginTop: "2rem",
  padding: "11px 24px",
});
