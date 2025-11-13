"use client";

import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import { styled } from "@mui/material/styles";

export const StyledRoot = styled("div")(({ theme }) => ({
  fontSize: 12,
  paddingBlock: 8,
  color: theme.palette.common.white,
  background: theme.palette.grey[900],
  ".left-content": {
    gap: ".5rem",
    display: "flex",
    alignItems: "center",
  },
  ".right-content": {
    gap: "1rem",
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    ".MuiDivider-root": {
      height: 13,
      marginBlock: "auto",
      borderColor: theme.palette.divider,
    },
  },
}));

export const StyledContainer = styled(Container)(() => ({
  height: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
}));

export const StyledChip = styled(Chip)(() => ({
  fontSize: 12,
  fontWeight: 600,
  "& .MuiChip-label": {
    paddingInline: ".8rem",
    textTransform: "uppercase",
  },
}));
