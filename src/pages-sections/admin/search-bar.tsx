"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import debounce from "lodash/debounce";
import Add from "@mui/icons-material/Add";
import Button from "@mui/material/Button";

import FlexBox from "components/flex-box/flex-box";
import SearchInput from "components/SearchInput";

interface WithButtonProps {
  placeholder?: string;
  buttonText: string;
  url: string;
}

interface WithoutButtonProps {
  placeholder?: string;
  buttonText?: never;
  url?: never;
}

type SearchBarProps = WithButtonProps | WithoutButtonProps;

export default function SearchBar({
  url,
  buttonText,
  placeholder = "Search..."
}: SearchBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [searchValue, setSearchValue] = useState(searchParams.get("query") || "");

  const debouncedSearch = useMemo(
    () =>
      debounce((key: string, value: string) => {
        const params = new URLSearchParams(searchParams);

        if (value.trim() === "") params.delete(key);
        else params.set(key, value.trim());

        params.delete("page");
        router.push(`${pathname}?${params.toString()}`, { scroll: false });
      }, 500),
    [searchParams, pathname, router]
  );

  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);

  const handleSearch = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setSearchValue(value);

      if (value !== searchParams.get("query")) {
        debouncedSearch("query", value);
      }
    },
    [debouncedSearch, searchParams]
  );

  return (
    <FlexBox mb={2} gap={2} justifyContent="space-between" flexWrap="wrap">
      <SearchInput
        type="search"
        value={searchValue}
        onChange={handleSearch}
        placeholder={placeholder}
      />

      {url && buttonText && (
        <Button
          href={url}
          color="info"
          variant="contained"
          startIcon={<Add />}
          LinkComponent={Link}
          sx={{
            minHeight: 44,
            width: {
              xs: "100%",
              sm: "auto"
            }
          }}
        >
          {buttonText}
        </Button>
      )}
    </FlexBox>
  );
}
