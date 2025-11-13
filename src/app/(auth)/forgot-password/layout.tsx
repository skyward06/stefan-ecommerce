import type { PropsWithChildren } from "react";
import Card from "@mui/material/Card";
import { FlexRowCenter } from "components/flex-box";

const cardStyles = {
  maxWidth: 500,
  width: "100%",
  padding: "2rem 3rem"
};

export default function Layout({ children }: PropsWithChildren) {
  return (
    <FlexRowCenter flexDirection="column" minHeight="100vh" px={2}>
      <Card elevation={3} sx={cardStyles}>
        {children}
      </Card>
    </FlexRowCenter>
  );
}
