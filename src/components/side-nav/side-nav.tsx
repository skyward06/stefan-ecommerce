import { useEffect, useState, ReactNode, useCallback } from "react";
import Drawer from "@mui/material/Drawer";

interface SideNavProps {
  open?: boolean;
  width?: number;
  children: ReactNode;
  toggle?: () => void;
  position?: "left" | "right";
  handler: (onClose: () => void) => ReactNode;
}

const drawerStyles = {
  zIndex: 15001
} as const;

export default function SideNav({
  position = "left",
  open = false,
  width = 280,
  children,
  handler,
  toggle
}: SideNavProps) {
  const [sideNavOpen, setSideNavOpen] = useState(open);

  const handleToggleSideNav = useCallback(() => {
    setSideNavOpen((prev) => !prev);
  }, []);

  useEffect(() => {
    setSideNavOpen(open);
  }, [open]);

  const handleClose = toggle || handleToggleSideNav;

  return (
    <aside role="complementary" aria-label={`${position} sidebar`}>
      <Drawer
        anchor={position}
        open={sideNavOpen}
        onClose={handleClose}
        sx={drawerStyles}
        slotProps={{
          transition: {
            sx: { width }
          }
        }}
      >
        {children}
      </Drawer>

      {handler(handleClose)}
    </aside>
  );
}
