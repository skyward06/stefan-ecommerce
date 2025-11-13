import Link from "next/link";
import Card from "@mui/material/Card";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import ShoppingBag from "@mui/icons-material/ShoppingBag";
import Add from "@mui/icons-material/Add";

const CARD_STYLE = {
  p: 6,
  textAlign: "center"
};

const ICON_STYLE = {
  fontSize: 72,
  color: "grey.500"
};

const TITLE_STYLE = {
  mt: 3,
  mb: 6,
  span: { fontSize: 16, fontWeight: 400 }
};

interface Props {
  title: string;
  tag: string;
  url: string;
}

export default function NotAvailable({ title, tag, url }: Props) {
  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" className="mb-1">
        {title}
      </Typography>

      <Card sx={CARD_STYLE}>
        <ShoppingBag sx={ICON_STYLE} />

        <Typography variant="h3" sx={TITLE_STYLE}>
          No {tag}s found. <br /> <span>Create your first {tag} to get started.</span>
        </Typography>

        <Link href={url}>
          <Button
            disableElevation
            size="large"
            color="primary"
            variant="contained"
            startIcon={<Add />}
          >
            Add New
          </Button>
        </Link>
      </Card>
    </div>
  );
}
