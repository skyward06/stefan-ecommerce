import Image from "next/image";
import Typography from "@mui/material/Typography";
import { NavLink } from "components/nav-link";
import { FlexRowCenter } from "components/flex-box";

import shoppingBag from "assets/images/logos/shopping-bag.svg";

export default function OrderNotFound() {
  return (
    <FlexRowCenter flexDirection="column" mt={8}>
      <Image alt="shopping-bag" src={shoppingBag} />

      <Typography variant="body1" sx={{ mt: 1, color: "grey.600", textAlign: "center" }}>
        Your orders is empty.{" "}
        <NavLink href="/" sx={{ textDecoration: "underline", color: "primary.main" }}>
          Start Shopping
        </NavLink>
      </Typography>
    </FlexRowCenter>
  );
}
