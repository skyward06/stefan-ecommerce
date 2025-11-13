import Link from "next/link";
import Typography from "@mui/material/Typography";

interface Props {
  url?: string;
  title: string;
  color?: string;
  borderColor?: string;
}

export function NavLinkTwo({
  color,
  url = "#",
  title = "SHOP NOW",
  borderColor = "primary.600"
}: Props) {
  return (
    <Link href={url}>
      <Typography
        variant="body1"
        fontWeight={600}
        sx={{
          display: "inline",
          borderBottom: "2px solid",
          borderColor,
          color
        }}
      >
        {title}
      </Typography>
    </Link>
  );
}
