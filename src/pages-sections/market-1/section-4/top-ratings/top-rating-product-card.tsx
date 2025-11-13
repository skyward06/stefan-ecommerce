import Rating from "@mui/material/Rating";
import Typography from "@mui/material/Typography";
import HoverBox from "components/HoverBox";
import LazyImage from "components/LazyImage";
import FlexRowCenter from "components/flex-box/flex-row-center";
import { currency } from "lib/helpers";

const styles = {
  image: {
    objectFit: "contain",
    objectPosition: "center center"
  },
  title: {
    fontWeight: 500,
    marginBottom: 0.5,
    textAlign: "center"
  },
  price: {
    fontWeight: 500,
    textAlign: "center"
  }
};

interface TopRatingProductCardProps {
  price: number;
  title: string;
  imgUrl: string;
  rating: number;
  reviewCount?: number;
}

export default function TopRatingProductCard({
  title,
  price,
  imgUrl,
  rating = 0,
  reviewCount = 0
}: TopRatingProductCardProps) {
  return (
    <div>
      <HoverBox mb={2} mx="auto" borderRadius={2} bgcolor="grey.100">
        <LazyImage alt={title} width={380} height={380} src={imgUrl} sx={styles.image} />
      </HoverBox>

      <FlexRowCenter mb={1} gap={0.5}>
        <Rating size="small" value={rating} color="warn" readOnly />
        <Typography component="small" fontSize={12}>
          ({reviewCount})
        </Typography>
      </FlexRowCenter>

      <Typography noWrap variant="body1" sx={styles.title}>
        {title}
      </Typography>

      <Typography noWrap variant="body1" color="primary" sx={styles.price}>
        {currency(price)}
      </Typography>
    </div>
  );
}
