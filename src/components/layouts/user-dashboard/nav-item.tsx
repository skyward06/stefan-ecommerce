"use client";

import { usePathname } from "next/navigation";
import { SvgIconComponent } from "@mui/icons-material";
import { StyledLink } from "./styles";

interface NavItemProps {
  href: string;
  title: string;
  Icon: SvgIconComponent;
}

export default function NavItem({ href, title, Icon }: NavItemProps) {
  const pathname = usePathname();

  return (
    <StyledLink href={href} isActive={pathname.includes(href)}>
      <Icon color="inherit" fontSize="small" className="nav-icon" />
      <span>{title}</span>
    </StyledLink>
  );
}
