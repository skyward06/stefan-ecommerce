"use client";

import { KeyboardEvent, useCallback, useState, useEffect, ChangeEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import TextField from "@mui/material/TextField";
import SearchOutlined from "@mui/icons-material/SearchOutlined";
import { IconWrapper, StyledRoot } from "./styles";

const SLOT_PROPS = {
  input: {
    sx: {
      border: 0,
      height: 46,
      padding: 0,
      borderRadius: 2,
      overflow: "hidden",
      backgroundColor: "grey.200",
      "& .MuiOutlinedInput-notchedOutline": {
        border: 1,
        borderColor: "grey.300"
      }
    },
    startAdornment: (
      <IconWrapper>
        <SearchOutlined className="icon" />
      </IconWrapper>
    )
  }
};

export default function SearchBox() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const query = searchParams.get("query");

  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Set mounted flag on client to avoid hydration mismatch
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  }, []);

  const handleSearch = useCallback(
    async (searchTerm: string) => {
      if (!searchTerm.trim()) return;

      try {
        setIsLoading(true);
        const params = new URLSearchParams(searchParams.toString());
        params.set("query", searchTerm.trim());
        router.push(`/products?${params.toString()}`);
      } catch (error) {
        console.error("Search navigation failed:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [router, searchParams]
  );

  const handleEnter = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        const element = e.target as HTMLInputElement;
        handleSearch(element.value);
        element.blur();
      }
    },
    [handleSearch]
  );

  // Keep search in sync with URL changes after mount
  useEffect(() => {
    if (!isMounted) return;

    if (query) {
      setSearch(query);
    } else {
      setSearch("");
    }
  }, [query, isMounted]);

  return (
    <StyledRoot>
      <TextField
        fullWidth
        variant="outlined"
        role="searchbox"
        aria-label="Search products"
        placeholder="Searching for..."
        value={search}
        disabled={isLoading}
        onKeyDown={handleEnter}
        onChange={handleChange}
        slotProps={SLOT_PROPS}
      />
    </StyledRoot>
  );
}
