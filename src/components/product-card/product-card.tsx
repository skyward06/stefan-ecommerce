import Link from "next/link";
import Rating from "@mui/material/Rating";
import Typography from "@mui/material/Typography";

import LazyImage from "components/LazyImage";
import { ContentWrapper, ImageWrapper, StyledCard, StyledChip } from "./styles";
import { currency } from "lib/helpers";
import Image from "next/image";

interface ProductCardProps {
  id: string;
  title: string;
  slug: string;
  price: number;
  imgUrl: string;
  rating?: number;
  salePrice?: number;
}

export default function ProductCard({
  id,
  slug,
  title,
  price,
  imgUrl,
  rating = 0,
  salePrice = 0
}: ProductCardProps) {
  const isOnSale = salePrice > 0 && salePrice < price;
  const displayPrice = isOnSale ? salePrice : price;
  const discount = isOnSale ? price - salePrice : 0;

  return (
    <StyledCard>
      <ImageWrapper>
        {isOnSale && <StyledChip size="small" label={`${currency(discount, 0)} off`} />}

        <Link href={`/products/${slug}`}>
          <Image
            fill
            priority
            src={imgUrl}
            className="thumbnail"
            alt={`Product image of ${title}`}
          />
        </Link>
      </ImageWrapper>

      <ContentWrapper>
        <div className="content">
          <Link href={`/products/${slug}`}>
            <Typography noWrap variant="h6" className="title" color="textSecondary">
              {title}
            </Typography>
          </Link>

          <Rating
            readOnly
            color="warn"
            size="small"
            value={rating}
            aria-label={`Product rated ${rating} out of 5 stars`}
          />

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
      </ContentWrapper>
    </StyledCard>
  );
}
