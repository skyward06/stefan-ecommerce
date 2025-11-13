"use client";

import { PropsWithChildren } from "react";
import { styled } from "@mui/material/styles";
import { useLayout } from "./dashboard-layout-context";

const RootStyle = styled("div", {
  shouldForwardProp: (prop) => prop !== "compact"
})<{ compact: boolean }>(({ theme, compact }) => ({
  transition: "margin-left 0.3s",
  marginLeft: compact ? 86 : 280,
  [theme.breakpoints.down("lg")]: { marginLeft: 0 }
}));

export function BodyWrapper({ children }: PropsWithChildren) {
  const { sidebarCompact } = useLayout();
  return <RootStyle compact={sidebarCompact}>{children}</RootStyle>;
}
