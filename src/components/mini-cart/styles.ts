"use client";

import { styled } from "@mui/material/styles";

export const StyledRoot = styled("div", {
  shouldForwardProp: (prop) => prop !== "hasItems"
})<{ hasItems: boolean }>(({ theme, hasItems }) => ({
  width: "100%",
  minWidth: 380,
  ".header": {
    height: 74,
    display: "flex",
    alignItems: "center",
    marginInline: "1.5rem",
    justifyContent: "space-between",
    ".heading": {
      gap: 8,
      display: "flex",
      alignItems: "center",
      color: theme.palette.secondary.main
    }
  },
  ".cart-bottom": {
    padding: "1.25rem"
  },
  ".cart-items": {
    height: `calc(100vh - ${hasItems ? "160px" : "75px"})`,
    overflow: "auto"
  }
}));

export const CartItemRoot = styled("div")(({ theme }) => ({
  gap: "1rem",
  display: "flex",
  alignItems: "center",
  paddingBlock: "1rem",
  paddingInline: "1.25rem",
  borderBottom: `1px solid ${theme.palette.divider}`,
  ".content": {
    flex: "1 1 0",
    overflow: "hidden",
    whiteSpace: "nowrap",
    textOverflow: "ellipsis",
    ".quantity": {
      gap: 8,
      display: "flex",
      alignItems: "center",
      ".count": { marginInline: "3px" }
    },
    ".price": {
      fontSize: 12,
      marginBottom: 8,
      color: theme.palette.grey[600]
    }
  }
}));

export const EmptyViewRoot = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  flexDirection: "column",
  justifyContent: "center",
  height: "calc(100% - 74px)",
  ".message": {
    maxWidth: 200,
    marginTop: "1rem",
    textAlign: "center",
    color: theme.palette.grey[600]
  }
}));
