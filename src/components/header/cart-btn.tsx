import Link from "next/link";

import Badge from "@mui/material/Badge";
import IconButton from "@mui/material/IconButton";
import ShoppingBagOutlined from "@mui/icons-material/ShoppingBagOutlined";

import { getCartLength } from "services/cart";

export default async function CartButton() {
  const cartLength = await getCartLength();

  return (
    <Badge badgeContent={cartLength} color="primary">
      <Link href="/cart" scroll={false}>
        <IconButton>
          <ShoppingBagOutlined className="icon" />
        </IconButton>
      </Link>
    </Badge>
  );
}
