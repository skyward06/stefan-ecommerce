"use client";

import Card from "@mui/material/Card";
import { styled } from "@mui/material/styles";

export const Title = styled("h2")(() => ({
  fontSize: 25,
  lineHeight: 1,
  fontWeight: 600,
  marginBottom: "2rem"
}));

export const StyledRoot = styled(Card)(({ theme }) => ({
  cursor: "pointer",
  position: "relative",
  overflow: "hidden",
  borderRadius: 16,
  aspectRatio: "1 / 1",
  "& .image-wrapper": {
    position: "absolute",
    inset: 0,
    transition: "transform 0.3s ease-in-out",
    "& img": {
      objectFit: "cover"
    }
  },
  "& .content": {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: "1.5rem",
    background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 100%)",
    "& h6": {
      fontSize: 16,
      fontWeight: 600,
      color: theme.palette.common.white,
      marginBottom: 4
    },
    "& p": {
      fontSize: 13,
      fontWeight: 500,
      color: theme.palette.grey[300]
    }
  },
  ":hover": {
    "& .image-wrapper": {
      transform: "scale(1.08)"
    }
  }
}));
