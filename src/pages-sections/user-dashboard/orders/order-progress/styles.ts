"use client";

import Avatar from "@mui/material/Avatar";
import { styled } from "@mui/material/styles";

// STYLED COMPONENTS
export const IconWrapper = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  marginTop: "2rem",
  marginBottom: "2rem",
  justifyContent: "space-between",
  [theme.breakpoints.down("sm")]: { flexDirection: "column" },
  ".icon-box": { position: "relative" }
}));

export const StyledAvatar = styled(Avatar)(({ theme }) => ({
  top: -2,
  right: -2,
  width: 22,
  height: 22,
  position: "absolute",
  color: theme.palette.success.main,
  backgroundColor: theme.palette.success.light
}));

export const IconAvatar = styled(Avatar, {
  shouldForwardProp: (prop) => prop !== "isActive"
})<{ isActive: boolean }>(({ theme, isActive }) => ({
  width: 60,
  height: 60,
  border: "5px solid white",
  color: isActive ? "white" : theme.palette.grey[500],
  backgroundColor: isActive ? theme.palette.primary.main : theme.palette.grey[200]
}));

export const Line = styled("div", {
  shouldForwardProp: (prop) => prop !== "isActive"
})<{ isActive: boolean }>(({ theme, isActive }) => ({
  height: 4,
  minWidth: 50,
  flex: "1 1 0",
  backgroundColor: isActive ? theme.palette.primary.main : theme.palette.grey[300],
  [theme.breakpoints.down("sm")]: { flex: "unset", height: 50, minWidth: 4 }
}));
