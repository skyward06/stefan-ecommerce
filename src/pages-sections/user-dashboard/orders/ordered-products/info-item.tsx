import FlexBox from "components/flex-box/flex-box";
import Typography from "@mui/material/Typography";

export default function InfoItem({ title, value }: { title: string; value: string }) {
  return (
    <FlexBox gap={1} alignItems="center">
      <Typography variant="body1" color="grey.600">
        {title}
      </Typography>

      <Typography variant="body1">{value}</Typography>
    </FlexBox>
  );
}
