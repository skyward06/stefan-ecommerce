import Link from "next/link";
import Image from "next/image";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";

import DeleteButton from "./delete-btn";
import QuantityButton from "./quantity-btn";

import { currency } from "lib/helpers";
import { CartItem } from "models/Cart.model";

import { CartItemRoot } from "../styles";

const avatarStyle = {
  width: 75,
  height: 75,
  borderRadius: 3
};

export default function MiniCartItem({ item }: { item: CartItem }) {
  return (
    <CartItemRoot key={item.id}>
      <Link href={`/products/${item.product.slug}`}>
        <Avatar variant="rounded" sx={avatarStyle}>
          <Image
            fill
            sizes="(75px, 75px)"
            alt={item.product.name}
            src={item.product.images[0]}
          />
        </Avatar>
      </Link>

      <div className="content">
        <Typography noWrap variant="h6">
          {item.product.name}
        </Typography>

        <Typography variant="body1" className="price">
          {item.variant && `${item.variant}  /  `}
          {currency(item.price)} x {item.quantity}
        </Typography>

        <div className="quantity">
          <QuantityButton quantity={item.quantity} itemId={item.id} />

          <Typography variant="h6" className="count">
            {item.quantity}
          </Typography>

          <QuantityButton isDecrement itemId={item.id} quantity={item.quantity} />
        </div>
      </div>

      <DeleteButton itemId={item.id} />
    </CartItemRoot>
  );
}
