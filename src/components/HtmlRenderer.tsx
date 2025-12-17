"use client";

import Box from "@mui/material/Box";
import parse from "html-react-parser";

interface Props {
  html: string;
  className?: string;
}

export default function HtmlRenderer({ html, className }: Props) {
  if (!html) return null;

  return (
    <Box
      className={className}
      sx={{
        "& h1": { typography: "h1", mt: 5, mb: 1 },
        "& h2": { typography: "h2", mt: 5, mb: 1 },
        "& h3": { typography: "h3", mt: 3, mb: 1 },
        "& h4": { typography: "h4", mt: 3, mb: 1 },
        "& h5": { typography: "h5", mt: 3, mb: 1 },
        "& h6": { typography: "h6", mt: 3, mb: 1 },
        "& p": { typography: "body1", mb: 2.5 },
        "& a": { color: "info.main", textDecoration: "underline" },
        "& img": { width: "100%", height: "auto", maxWidth: "100%", mb: 2.5 },
        "& ul": { pl: 2, listStyleType: "disc" },
        "& ol": { pl: 2 },
        "& li": { lineHeight: 2 },
        "& blockquote": {
          lineHeight: 1.5,
          fontSize: "1.5em",
          margin: "24px auto",
          position: "relative",
          fontFamily: "Georgia, serif",
          p: 3,
          pl: 8,
          color: "text.secondary",
          borderLeft: (theme) => `solid 8px ${theme.palette.divider}`,
          maxWidth: { md: 640 }
        },
        "& hr": {
          my: 4,
          borderColor: "divider",
          borderWidth: 0,
          borderBottomWidth: "thin"
        },
        "& code": {
          px: 0.5,
          py: 0.25,
          fontSize: "85%",
          borderRadius: 1,
          bgcolor: "grey.200",
          color: "error.main",
          fontFamily: "Consolas, Monaco, monospace"
        },
        "& pre": {
          position: "relative",
          p: 2,
          mb: 2.5,
          borderRadius: 2,
          bgcolor: (theme) => (theme.palette.mode === "dark" ? "#1e1e1e" : "#f5f5f5"),
          fontFamily: "Consolas, Monaco, monospace",
          fontSize: "0.875rem",
          lineHeight: 1.6,
          overflow: "auto",
          "& code": {
            px: 0,
            py: 0,
            bgcolor: "transparent",
            color: "inherit",
            fontSize: "inherit"
          }
        }
      }}
    >
      {parse(html)}
    </Box>
  );
}
