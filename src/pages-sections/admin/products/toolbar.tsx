import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import debounce from "lodash/debounce";
import Add from "@mui/icons-material/Add";
import Button from "@mui/material/Button";

import SearchInput from "components/SearchInput";
import { FlexBox } from "components/flex-box";

export default function Toolbar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [searchShops, setSearchShops] = useState(searchParams.get("shop") || "");
  const [searchProducts, setSearchProducts] = useState(searchParams.get("query") || "");

  const isVendorRoute = pathname.includes("/vendor");
  const createUrl = `/${isVendorRoute ? "vendor" : "admin"}/products/create`;

  const debouncedSearch = useMemo(
    () =>
      debounce((key: string, value: string) => {
        const params = new URLSearchParams(searchParams);

        if (value.trim() === "") params.delete(key);
        else params.set(key, value.trim());

        params.delete("page");
        router.push(`${pathname}?${params.toString()}`, { scroll: false });
      }, 400),
    [searchParams, pathname, router]
  );

  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);

  const handleSearchProducts = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setSearchProducts(value);

      if (value !== searchParams.get("query")) {
        debouncedSearch("query", value);
      }
    },
    [debouncedSearch, searchParams]
  );

  const handleSearchShops = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setSearchShops(value);

      if (value !== searchParams.get("shop")) {
        debouncedSearch("shop", value);
      }
    },
    [debouncedSearch, searchParams]
  );

  return (
    <FlexBox mb={2} gap={2} justifyContent="space-between" flexWrap="wrap">
      <FlexBox
        gap={2}
        minWidth={{ xs: "100%", sm: "70%" }}
        flexDirection={{ xs: "column", sm: "row" }}
      >
        <SearchInput
          placeholder="Search Product..."
          value={searchProducts}
          onChange={handleSearchProducts}
        />

        {!isVendorRoute && (
          <SearchInput
            placeholder="Search Shop..."
            value={searchShops}
            onChange={handleSearchShops}
          />
        )}
      </FlexBox>

      <Button
        color="info"
        href={createUrl}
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
        Add Product
      </Button>
    </FlexBox>
  );
}
