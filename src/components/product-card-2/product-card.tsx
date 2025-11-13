import Link from "next/link";
import Rating from "@mui/material/Rating";
import Typography from "@mui/material/Typography";

import LazyImage from "components/LazyImage";
// import FavoriteButton from "./favorite-button";

import { currency } from "lib/helpers";
import { ContentWrapper, ImageContainer } from "./styles";

interface Props {
  id: string;
  title: string;
  slug: string;
  price: number;
  imgUrl: string;
  rating?: number;
  salePrice?: number;
  totalReviews?: number;
}

export default function ProductCard2({
  slug,
  title,
  price,
  imgUrl,
  rating = 0,
  salePrice = 0
}: Props) {
  const isOnSale = salePrice > 0 && salePrice < price;
  const displayPrice = isOnSale ? salePrice : price;

  return (
    <div>
      <Link href={`/products/${slug}`}>
        <ImageContainer>
          <LazyImage
            src={imgUrl}
            alt={title}
            width={270}
            height={270}
            loading="lazy"
            priority={false}
            sizes="(max-width: 768px) 100vw, 270px"
            placeholder="blur"
            blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1NTAgNTUwIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjVmNWY1Ii8+PC9zdmc+"
            sx={{ objectFit: "contain" }}
          />
        </ImageContainer>
      </Link>

      <ContentWrapper>
        <div>
          <Typography noWrap variant="h6" className="title">
            {title}
          </Typography>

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

        {/* <FavoriteButton /> */}
      </ContentWrapper>
    </div>
  );
}
