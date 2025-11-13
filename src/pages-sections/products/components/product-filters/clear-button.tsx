"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import Button from "@mui/material/Button";

export default function ClearButton() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (searchParams.size === 0) return null;

  return (
    <Button
      fullWidth
      disableElevation
      color="error"
      variant="contained"
      LinkComponent={Link}
      href={pathname}
      sx={{ mt: 2 }}
    >
      Clear all filters
    </Button>
  );
}
