"use client";

import { useCallback } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";

import Typography from "@mui/material/Typography";

interface CategoryItemProps {
  name: string;
  slug: string;
}

export default function CategoryItem({ name, slug }: CategoryItemProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const getOptionUrl = useCallback(
    (slug: string) => {
      const params = new URLSearchParams(searchParams);
      params.set("category", slug);
      return `${pathname}?${params.toString()}`;
    },
    [pathname, searchParams]
  );

  return (
    <Link key={slug} href={getOptionUrl(slug)}>
      <Typography
        variant="body1"
        key={name}
        sx={{
          py: 0.75,
          cursor: "pointer",
          transition: "all 0.2s ease-in-out",
          color: searchParams.get("category") === slug ? "primary.main" : "grey.600",
          "&:hover": { color: "primary.main" }
        }}
      >
        {name}
      </Typography>
    </Link>
  );
}
