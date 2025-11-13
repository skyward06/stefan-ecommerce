"use client";

import { styled } from "@mui/material/styles";

export const StyledRoot = styled("div")(({ theme }) => ({
  flex: "1 1 0",
  maxWidth: 650,
  marginInline: "auto",
  position: "relative"
}));

export const IconWrapper = styled("div")(({ theme }) => ({
  marginRight: "1rem",
  paddingInline: "1rem",
  display: "grid",
  alignItems: "center",
  justifyContent: "center",
  borderRight: `1px solid ${theme.palette.grey[400]}`,
  "& .icon": {
    fontSize: 17,
    color: theme.palette.grey[600]
  }
}));
