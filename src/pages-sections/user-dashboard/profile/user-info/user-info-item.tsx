import Typography from "@mui/material/Typography";
import FlexBox from "components/flex-box/flex-box";

export default function UserInfoItem({ title, value }: { title: string; value: string }) {
  return (
    <FlexBox flexDirection="column" p={1}>
      <Typography variant="body1" sx={{ color: "grey.600", mb: 0.5 }}>
        {title}
      </Typography>

      <span>{value}</span>
    </FlexBox>
  );
}
