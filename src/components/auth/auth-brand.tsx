import Typography from "@mui/material/Typography";
import FlexRowCenter from "components/flex-box/flex-row-center";
import { Logo } from "components/header";

interface AuthBrandProps {
  title: string;
}

export async function AuthBrand({ title }: AuthBrandProps) {
  return (
    <FlexRowCenter flexDirection="column" gap={1.5} mb={4}>
      <Logo />
      <Typography variant="h5">{title}</Typography>
    </FlexRowCenter>
  );
}
