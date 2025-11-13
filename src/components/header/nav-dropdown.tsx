"use client";

import { Fragment, useCallback, useState } from "react";
import { signOut } from "next-auth/react";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import IconButton from "@mui/material/IconButton";
import AccountCircleOutlined from "@mui/icons-material/AccountCircleOutlined";

import { NavLink } from "components/nav-link";

interface Props {
  role: "ADMIN" | "SELLER" | "CUSTOMER" | undefined;
}

const styles = {
  menu: {
    zIndex: 2001,
    marginTop: 1
  }
};

export function NavDropdown({ role }: Props) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const handleClose = useCallback(() => {
    setAnchorEl(null);
  }, []);

  const handleOpen = useCallback((e: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(e.currentTarget);
  }, []);

  return (
    <Fragment>
      <IconButton onClick={handleOpen}>
        <AccountCircleOutlined className="icon" />
      </IconButton>

      <Menu
        elevation={2}
        id="profile-menu"
        anchorEl={anchorEl}
        onClose={handleClose}
        open={Boolean(anchorEl)}
        sx={styles.menu}
      >
        {role === "ADMIN" && (
          <NavLink href="/admin/dashboard" onClick={handleClose}>
            <MenuItem>Dashboard</MenuItem>
          </NavLink>
        )}

        {role === "SELLER" && (
          <NavLink href="/seller/dashboard" onClick={handleClose}>
            <MenuItem>Dashboard</MenuItem>
          </NavLink>
        )}

        <NavLink href="/dashboard/profile" onClick={handleClose}>
          <MenuItem>Profile</MenuItem>
        </NavLink>

        <NavLink href="/dashboard/orders" onClick={handleClose}>
          <MenuItem>Orders</MenuItem>
        </NavLink>

        <MenuItem onClick={() => signOut({ callbackUrl: "/login" })}>Logout</MenuItem>
      </Menu>
    </Fragment>
  );
}
