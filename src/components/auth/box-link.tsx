"use client";

import Link from "next/link";
import Box from "@mui/material/Box";

interface BoxLinkProps {
  title: string;
  href: string;
}

export function BoxLink({ href, title }: BoxLinkProps) {
  return (
    <Box
      href={href}
      component={Link}
      fontWeight={600}
      borderColor="grey.900"
      borderBottom="1px solid"
    >
      {title}
    </Box>
  );
}
