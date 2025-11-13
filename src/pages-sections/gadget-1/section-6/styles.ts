"use client";

import Card from "@mui/material/Card";
import { styled } from "@mui/material/styles";

// STYLED COMPONENT
export const StyledCard = styled(Card, {
  shouldForwardProp: (prop) => prop !== "imageUrl"
})<{ imageUrl?: string }>(({ theme, imageUrl }) => ({
  padding: "3rem 4rem",
  boxShadow: theme.shadows[6],
  backgroundRepeat: "no-repeat",
  backgroundPosition: "top right",
  backgroundImage: `linear-gradient(to right,#fff 70%, transparent), url(${imageUrl})`,
  ":hover": { boxShadow: theme.shadows[4] },
  ".content": { maxWidth: 390 },
  [theme.breakpoints.down("sm")]: { padding: "2rem" },
  "& .description": {
    marginTop: "0.5rem",
    marginBottom: "1.5rem",
    color: theme.palette.grey[600]
  },
  "& .title": {
    fontSize: 25,
    fontWeight: 600,
    lineHeight: 1.3
  }
}));
