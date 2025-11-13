"use client";

import type { PropsWithChildren } from "react";
import MuiDrawer from "@mui/material/Drawer";
import useDrawer from "hooks/use-drawer";

export default function Drawer({ children }: PropsWithChildren) {
  const { open, handleBack } = useDrawer();

  return (
    <MuiDrawer open={open} anchor="right" onClose={handleBack} sx={{ zIndex: 9999 }}>
      {children}
    </MuiDrawer>
  );
}
