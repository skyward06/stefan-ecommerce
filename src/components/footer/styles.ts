"use client";

import Link from "next/link";
import { styled } from "@mui/material/styles";

export const StyledLink = styled(Link)(({ theme }) => ({
  borderRadius: 4,
  display: "block",
  cursor: "pointer",
  position: "relative",
  padding: "0.3rem 0rem",
  color: theme.palette.grey[500],
  "&:hover": { color: theme.palette.grey[100] },
}));

export const StyledFooter = styled("footer")(({ theme }) => ({
  paddingBlock: "5rem",
  backgroundColor: "#222935",
  ".MuiContainer-root": { color: "white", overflow: "hidden" },
  [theme.breakpoints.down("md")]: {
    paddingBlock: "2rem",
    marginBottom: "4rem",
  },
}));

export const Heading = styled("h6")({
  fontSize: 18,
  lineHeight: 1,
  fontWeight: 500,
  marginBottom: 12,
});
