import type { PropsWithChildren } from "react";
import Drawer from "@mui/material/Drawer";
import { styled } from "@mui/material/styles";

const Wrapper = styled("div")(({ theme }) => ({
  height: "100%",
  width: "inherit",
  position: "fixed",
  overflow: "hidden",
  boxShadow: theme.shadows[1],
  zIndex: theme.zIndex.drawer + 3,
  backgroundColor: theme.palette.grey[50]
}));

interface Props extends PropsWithChildren {
  open: boolean;
  onClose: () => void;
  drawerWidth?: number;
}

export default function LayoutDrawer({
  open,
  children,
  drawerWidth = 280,
  onClose
}: Props) {
  return (
    <Drawer
      open={open}
      anchor="left"
      onClose={onClose}
      slotProps={{
        paper: {
          sx: {
            width: drawerWidth
          }
        }
      }}
    >
      <Wrapper>{children}</Wrapper>
    </Drawer>
  );
}
