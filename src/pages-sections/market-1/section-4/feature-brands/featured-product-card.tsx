import Typography from "@mui/material/Typography";
import HoverBox from "components/HoverBox";
import LazyImage from "components/LazyImage";

interface FeaturedProductCardProps {
  title: string;
  imgUrl: string;
}

export default function FeaturedProductCard({ imgUrl, title }: FeaturedProductCardProps) {
  return (
    <div>
      <HoverBox borderRadius={2} mb={1} height={170} bgcolor="grey.100">
        <LazyImage
          fill
          alt={title}
          src={imgUrl}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          sx={{ objectFit: "contain", padding: "1rem" }}
        />
      </HoverBox>

      <Typography variant="h6">{title}</Typography>
    </div>
  );
}
