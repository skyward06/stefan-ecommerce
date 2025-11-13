"use client";

import { Fragment } from "react";
import Link from "next/link";
import Globe from "icons/Globe";
import Toggle from "icons/Toggle";
import { useLayout } from "../dashboard-layout-context";
import { CustomButton, ToggleWrapper } from "./styles";

export function LeftContent() {
  const { handleOpenMobileSidebar } = useLayout();

  return (
    <Fragment>
      <ToggleWrapper onClick={handleOpenMobileSidebar}>
        <Toggle />
      </ToggleWrapper>

      <CustomButton
        LinkComponent={Link}
        href="/"
        startIcon={<Globe sx={{ color: "grey.900" }} />}
      >
        Browse Website
      </CustomButton>
    </Fragment>
  );
}
