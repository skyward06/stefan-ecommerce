"use client";

import Tabs from "@mui/material/Tabs";
import { styled } from "@mui/material/styles";

export const StyledRoot = styled("div")(({ theme }) => ({
  width: "100%",
  "& strong": { fontWeight: 600 },
  "& .rating": {
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(1),
    marginBlock: theme.spacing(2)
  },
  "& .price": {
    paddingTop: theme.spacing(1),
    marginBottom: theme.spacing(3),
    ".error": {
      color: theme.palette.error.main
    },
    del: {
      fontSize: 20,
      marginLeft: 8,
      fontWeight: 500,
      color: theme.palette.grey[600]
    }
  },
  "& .shop": {
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(1),
    marginTop: theme.spacing(2)
  },
  "& .variant-group": {
    gap: "0.5rem",
    display: "flex",
    alignItems: "center",
    "& .MuiChip-root": { cursor: "pointer" }
  }
}));

export const ProductImageWrapper = styled("div")(({ theme }) => ({
  height: 500,
  display: "flex",
  overflow: "hidden",
  position: "relative",
  justifyContent: "center",
  backgroundColor: "white",
  borderRadius: theme.spacing(3),
  marginBottom: theme.spacing(2),
  border: `1px solid ${theme.palette.grey[300]}`,
  "& img": { objectFit: "cover" },
  [theme.breakpoints.down("sm")]: { height: 300 },
  "& + .preview-images": {
    overflow: "auto",
    display: "flex",
    gap: theme.spacing(1),
    justifyContent: "center"
  },

  "& .warning": {
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: theme.palette.grey[500]
  }
}));

export const PreviewImage = styled("div", {
  shouldForwardProp: (prop) => prop !== "selected"
})<{ selected: boolean }>(({ theme, selected }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "10px",
  overflow: "hidden",
  width: 64,
  height: 64,
  cursor: "pointer",
  position: "relative",
  backgroundColor: "white",
  opacity: selected ? 1 : 0.5,
  transition: "all 0.2s ease-in-out",
  border: `1px solid ${selected ? theme.palette.primary.main : theme.palette.grey[400]}`
}));

export const ReviewRoot = styled("div")(({ theme }) => ({
  maxWidth: 600,
  marginBottom: theme.spacing(4),
  "& .user-info": {
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(2),
    marginBottom: theme.spacing(2),
    "& .user-avatar": { width: 48, height: 48 },
    "& .user-name": { marginBottom: theme.spacing(1) },
    "& .user-rating": {
      display: "flex",
      alignItems: "center",
      gap: theme.spacing(1.25)
    }
  },
  "& .user-comment": {
    color: theme.palette.grey[700]
  }
}));

export const StyledTabs = styled(Tabs)(({ theme }) => ({
  minHeight: 0,
  marginTop: 80,
  marginBottom: 24,
  borderBottom: `1px solid ${theme.palette.text.disabled}`,
  "& .inner-tab": {
    minHeight: 40,
    fontWeight: 600,
    textTransform: "capitalize"
  }
}));
