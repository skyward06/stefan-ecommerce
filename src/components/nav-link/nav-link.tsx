"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnchorHTMLAttributes } from "react";
import { styled, SxProps, Theme } from "@mui/material/styles";

const StyledLink = styled(Link, {
  shouldForwardProp: (prop) => prop !== "active"
})<{ active: boolean }>(({ theme, active }) => ({
  position: "relative",
  transition: "color 150ms ease-in-out",
  color: active ? theme.palette.primary.main : "inherit",
  "&:hover": { color: `${theme.palette.primary.main} !important` }
}));

export interface NavLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  className?: string;
  sx?: SxProps<Theme>;
}

export function NavLink({ sx, href, children, className, ...props }: NavLinkProps) {
  const pathname = usePathname();

  const isActive = () => {
    if (href === "/") return pathname === href;
    return pathname.includes(href);
  };

  return (
    <StyledLink sx={sx} href={href} active={isActive()} className={className} {...props}>
      {children}
    </StyledLink>
  );
}
