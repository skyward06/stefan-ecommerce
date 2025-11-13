"use client";

import { useCallback } from "react";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import LogoutOutlined from "@mui/icons-material/LogoutOutlined";
import { StyledButton } from "./styles";

export default function Logout() {
  const pathname = usePathname();
  const handleLogout = useCallback(() => {
    signOut({ redirectTo: `/login?callbackUrl=${pathname}` });
  }, [pathname]);

  return (
    <StyledButton onClick={handleLogout}>
      <LogoutOutlined color="inherit" fontSize="small" className="nav-icon" />
      <span>Logout</span>
    </StyledButton>
  );
}
