"use client";

import { memo, PropsWithChildren, useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Apps from "@mui/icons-material/Apps";
import ViewList from "@mui/icons-material/ViewList";
import FilterList from "@mui/icons-material/FilterList";

import SortSelector from "./sort-selector";
import { SideNav } from "components/side-nav";
import { TopFiltersRoot } from "../styles";
import { SORT_OPTIONS } from "utils/constants";

interface Props extends PropsWithChildren {
  productsCount: number;
}

const TopFilterAction = memo(({ productsCount, children }: Props) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const searchQuery = searchParams.get("query");
  const category = searchParams.get("category");

  const view = searchParams.get("view") || "grid";
  const sortBy = searchParams.get("sortBy") || SORT_OPTIONS[0].value;

  const handleSortChange = useCallback(
    (value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === "RELEVANCE") params.delete("sortBy");
      else params.set("sortBy", value);
      router.push(`${pathname}?${params.toString()}`);
    },
    [pathname, router, searchParams]
  );

  const handleViewChange = useCallback(
    (view: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("view", view);
      router.push(`${pathname}?${params.toString()}`);
    },
    [pathname, router, searchParams]
  );

  return (
    <TopFiltersRoot>
      {searchQuery || category ? (
        <div>
          <Typography variant="h5" mb={0.5}>
            {searchQuery ? `Searching for “${searchQuery}”` : `Category: “${category}”`}
          </Typography>

          <Typography variant="body1" color="grey.600">
            {productsCount} results found
          </Typography>
        </div>
      ) : (
        <div />
      )}

      <div className="right">
        <SortSelector value={sortBy} onChange={handleSortChange} />

        <div className="view-options">
          <Typography color="grey.600" variant="body1" mr={1}>
            View:
          </Typography>

          <IconButton onClick={() => handleViewChange("grid")}>
            <Apps fontSize="small" color={view === "grid" ? "primary" : "inherit"} />
          </IconButton>

          <IconButton onClick={() => handleViewChange("list")}>
            <ViewList fontSize="small" color={view === "list" ? "primary" : "inherit"} />
          </IconButton>

          {/* SHOW IN THE SMALL DEVICE */}
          <Box display={{ md: "none", xs: "block" }}>
            <SideNav
              handler={(close) => (
                <IconButton onClick={close} aria-label="Open filters">
                  <FilterList fontSize="small" />
                </IconButton>
              )}
            >
              <Box px={3} py={2}>
                {children}
              </Box>
            </SideNav>
          </Box>
        </div>
      </div>
    </TopFiltersRoot>
  );
});

TopFilterAction.displayName = "TopFilterAction";

export default TopFilterAction;
