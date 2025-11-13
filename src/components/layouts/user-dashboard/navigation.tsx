import Typography from "@mui/material/Typography";
import PlaceOutlined from "@mui/icons-material/PlaceOutlined";
import PersonOutlined from "@mui/icons-material/PersonOutlined";
import ShoppingBagOutlined from "@mui/icons-material/ShoppingBagOutlined";

import Logout from "./logout";
import NavItem from "./nav-item";
import { MainContainer } from "./styles";

const MENUS = [
  {
    id: 1,
    title: "Orders",
    href: "/dashboard/orders",
    Icon: ShoppingBagOutlined
  },
  {
    id: 2,
    title: "Profile",
    href: "/dashboard/profile",
    Icon: PersonOutlined
  },
  {
    id: 3,
    title: "Addresses",
    href: "/dashboard/address",
    Icon: PlaceOutlined
  }
];

export default function Navigation() {
  return (
    <MainContainer>
      <Typography variant="body1" className="title">
        DASHBOARD
      </Typography>

      {MENUS.map(({ Icon, href, title, id }) => (
        <NavItem key={id} href={href} title={title} Icon={Icon} />
      ))}

      <Logout />
    </MainContainer>
  );
}
