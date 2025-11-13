import Link from "next/link";
import Image from "next/image";
import Typography from "@mui/material/Typography";

import DeleteButton from "./delete-btn";
import QuantityButton from "./quantity-button";
import { Wrapper } from "../styles";

import { currency } from "lib/helpers";
import type { CartItem as CartItemType } from "models/Cart.model";

export default function CartItem({ item }: { item: CartItemType }) {
  const { id, price, product, quantity } = item;

  return (
    <Wrapper>
      <div className="image-container">
        <Image
          fill
          priority
          alt={product.name}
          src={product.images[0]}
          sizes="(max-width: 425px) 100vw, (max-width: 768px) 200px, (max-width: 1024px) 200px, 200px"
        />
      </div>

      <DeleteButton itemId={id} />

      <div className="content">
        <Link href={`/products/${product.slug}`}>
          <Typography noWrap component="h3" fontSize={18}>
            {product.name}
          </Typography>
        </Link>

        <div className="price">
          <Typography variant="body1" color="grey.600">
            {currency(price)} x {quantity}
          </Typography>

          <Typography variant="h6" color="primary">
            {currency(price * quantity)}
          </Typography>
        </div>

        <div className="btn-group">
          <QuantityButton isDecrement itemId={id} quantity={quantity} />
          <Typography variant="h6">{quantity}</Typography>
          <QuantityButton itemId={id} quantity={quantity} />
        </div>
      </div>
    </Wrapper>
  );
}
