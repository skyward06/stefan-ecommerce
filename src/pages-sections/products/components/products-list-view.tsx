import { memo } from "react";
import Link from "next/link";
import Rating from "@mui/material/Rating";
import Typography from "@mui/material/Typography";

import LazyImage from "components/LazyImage";
import { currency } from "lib/helpers";

import { ProductCardRoot } from "../styles";
import type { Product } from "../types";

function ProductsListView({ products }: { products: Product[] }) {
  return products.map(({ id, name, price, rating, salePrice, slug, images }) => {
    const isOnSale = salePrice > 0 && salePrice < price;
    const displayPrice = isOnSale ? salePrice : price;
    const discount = isOnSale ? price - salePrice : 0;

    return (
      <ProductCardRoot key={id}>
        <div className="img-wrapper">
          {/* {isOnSale && <DiscountChip discount={discount} />} */}
          <LazyImage alt={name} width={500} height={500} src={images[0]} />
        </div>

        <div className="content">
          <div>
            <Link href={`/products/${slug}`}>
              <Typography noWrap variant="h5" sx={{ my: 1 }}>
                {name}
              </Typography>
            </Link>

            {/* <Typography variant="body1" className="description" mb={2}>
              {product.description.slice(0, 100)}
            </Typography> */}

            <Rating size="small" value={rating} color="warn" readOnly />

            <div className="price">
              <Typography variant="body1" color="primary" fontWeight={600}>
                {currency(displayPrice)}
              </Typography>

              {isOnSale && (
                <del className="original" aria-label="Original price">
                  {currency(price)}
                </del>
              )}
            </div>
          </div>
        </div>
      </ProductCardRoot>
    );
  });
}

export default memo(ProductsListView);
