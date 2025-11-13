"use client";

import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import { styled } from "@mui/material/styles";

export const StyledCard = styled(Card)(() => ({
  height: "100%",
  margin: "auto",
  display: "flex",
  overflow: "hidden",
  position: "relative",
  flexDirection: "column",
  justifyContent: "space-between",
  transition: "all 250ms ease-in-out",
  ":hover .hover-box": { opacity: 1 }
}));

export const ImageWrapper = styled("div")(({ theme }) => ({
  height: 350,
  transition: "0.3s",
  textAlign: "center",
  position: "relative",
  display: "inline-block",
  overflow: "hidden",
  ":hover .thumbnail": {
    scale: 0.9
  },
  "& .thumbnail": {
    outline: "none",
    display: "block",
    transition: "0.3s",
    objectFit: "cover",
    objectPosition: "center",
    aspectRatio: "1/1"
  },
  [theme.breakpoints.down("sm")]: {
    display: "block"
  },
  [theme.breakpoints.up("xs")]: {
    height: 300
  },
  [theme.breakpoints.up("lg")]: {
    height: 350
  },
  [theme.breakpoints.up("xl")]: {
    height: 400
  }
}));

export const HoverIconWrapper = styled("div")(({ theme }) => ({
  zIndex: 2,
  top: "7px",
  opacity: 0,
  right: "15px",
  display: "flex",
  cursor: "pointer",
  position: "absolute",
  flexDirection: "column",
  transition: "all 0.3s ease-in-out",
  color: theme.palette.grey[500]
}));

export const ContentWrapper = styled("div")(({ theme }) => ({
  gap: 8,
  display: "flex",
  padding: "1rem",
  borderTop: `1px solid ${theme.palette.grey[200]}`,
  "& > .content": {
    flex: "1 1 0",
    marginInlineEnd: ".5rem",
    ".title": { marginBottom: ".5rem" },
    ".price": {
      mt: 4,
      gap: 8,
      display: "flex",
      alignItems: "center",
      ".original": {
        fontSize: 12,
        fontWeight: 500,
        color: theme.palette.grey[600]
      }
    }
  }
}));

export const StyledChip = styled(Chip)(() => ({
  zIndex: 1,
  top: "15px",
  left: "15px",
  paddingLeft: 3,
  paddingRight: 3,
  fontWeight: 500,
  borderRadius: 8,
  fontSize: "10px",
  position: "absolute"
}));
