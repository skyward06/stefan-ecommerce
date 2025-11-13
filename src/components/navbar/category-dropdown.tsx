"use client";

import { PropsWithChildren, useCallback, useEffect, useState } from "react";
import Typography from "@mui/material/Typography";
import Category from "icons/Category";
import ChevronRight from "icons/ChevronRight";
import { CategoryMenuButton, CategoryMenuRoot } from "./styles";

export default function CategoryDropdown({ children }: PropsWithChildren) {
  const [open, setOpen] = useState(false);

  const handleCloseMenu = useCallback(() => setOpen(false), []);

  useEffect(() => {
    window.addEventListener("click", handleCloseMenu);
    window.addEventListener("scroll", handleCloseMenu);

    return () => {
      window.removeEventListener("click", handleCloseMenu);
      window.removeEventListener("scroll", handleCloseMenu);
    };
  }, [handleCloseMenu]);

  return (
    <CategoryMenuRoot open={open}>
      <CategoryMenuButton
        variant="text"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((open) => !open);
        }}
      >
        <div className="prefix">
          <Category fontSize="small" className="icon" />
          <Typography variant="h6">Categories</Typography>
        </div>

        <ChevronRight className="dropdown-icon" fontSize="small" />
      </CategoryMenuButton>

      <div className="categories">{children}</div>
    </CategoryMenuRoot>
  );
}
