import Typography from "@mui/material/Typography";
import FlexBetween from "components/flex-box/flex-between";

export default function OrderSummeryItem({
  title,
  value
}: {
  title: string;
  value: string;
}) {
  return (
    <FlexBetween mb={1}>
      <Typography color="textSecondary" variant="body1">
        {title}
      </Typography>

      <Typography variant="h6">{value}</Typography>
    </FlexBetween>
  );
}
