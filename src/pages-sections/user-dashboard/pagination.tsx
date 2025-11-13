"use client";

import { useRouter, useSearchParams } from "next/navigation";
import MuiPagination from "@mui/material/Pagination";

export default function Pagination({ pageCount }: { pageCount: number }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  if (pageCount <= 1) return null;

  const changePage = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    router.push("?" + params.toString());
  };

  return (
    <MuiPagination
      count={pageCount}
      onChange={(_, page) => changePage(page)}
      sx={{ display: "flex", justifyContent: "center", mt: 5 }}
    />
  );
}
