"use client";

import Box, { BoxProps } from "@mui/material/Box";

export default function FlexBetween({ children, ...props }: BoxProps) {
  return (
    <Box display="flex" justifyContent="space-between" alignItems="center" {...props}>
      {children}
    </Box>
  );
}
