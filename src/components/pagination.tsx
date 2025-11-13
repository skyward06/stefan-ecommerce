"use client";

import { useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import MuiPagination from "@mui/material/Pagination";
import { SxProps, Theme } from "@mui/material/styles";

const styles = {
  mt: 5,
  display: "flex",
  justifyContent: "center"
};

interface PaginationProps {
  pageCount: number;
  sx?: SxProps<Theme>;
}

export default function Pagination({ pageCount, sx }: PaginationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;

  const changePage = useCallback(
    (page: number) => {
      const params = new URLSearchParams(searchParams);
      if (currentPage === page) return;

      params.set("page", page.toString());
      router.push(`?${params.toString()}`);
    },
    [router, searchParams, currentPage]
  );

  if (pageCount <= 1) return null;

  return (
    <MuiPagination
      count={pageCount}
      page={currentPage}
      onChange={(_, page) => changePage(page)}
      sx={{ ...styles, ...sx }}
    />
  );
}
