import Badge from "@mui/material/Badge";
import { Theme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

import Home from "icons/Home";
import User2 from "icons/User2";
import CategoryOutlined from "icons/CategoryOutline";
import ShoppingBagOutlined from "icons/ShoppingBagOutlined";

import { iconStyle, StyledNavLink, Wrapper } from "./styles";

export default function MobileNavigationBar() {
  const DOWN_900 = useMediaQuery((theme: Theme) => theme.breakpoints.down(900));

  if (DOWN_900) {
    return (
      <Wrapper>
        {list.map(({ Icon, href, title }) => (
          <StyledNavLink href={href} key={title}>
            {title === "Cart" ? (
              <Badge badgeContent={0} color="primary">
                <Icon fontSize="small" sx={iconStyle} />
              </Badge>
            ) : (
              <Icon sx={iconStyle} fontSize="small" />
            )}

            {title}
          </StyledNavLink>
        ))}
      </Wrapper>
    );
  }

  return null;
}

const list = [
  {
    title: "Home",
    Icon: Home,
    href: "/",
  },
  {
    title: "Category",
    Icon: CategoryOutlined,
    href: "/mobile-category-nav",
  },
  {
    title: "Cart",
    Icon: ShoppingBagOutlined,
    href: "/cart",
  },
  {
    title: "Account",
    Icon: User2,
    href: "/dashboard/profile",
  },
];
