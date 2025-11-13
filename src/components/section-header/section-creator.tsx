import { ReactNode } from "react";
import Container from "@mui/material/Container";
import Box, { BoxProps } from "@mui/material/Box";
import SectionHeader from "./section-header";

interface SectionCreatorProps extends BoxProps {
  title?: string;
  icon?: ReactNode;
  seeMoreLink?: string;
}

export default function SectionCreator({
  icon,
  title,
  children,
  seeMoreLink,
  ...others
}: SectionCreatorProps) {
  return (
    <Box mb={7.5} {...others}>
      <Container sx={{ pb: "1rem" }}>
        {title ? <SectionHeader title={title} icon={icon} /> : null}

        {children}
      </Container>
    </Box>
  );
}
