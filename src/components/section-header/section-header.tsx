import { ReactNode } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

interface SectionHeaderProps {
  title: string;
  icon?: ReactNode;
}

export default function SectionHeader({ title, icon }: SectionHeaderProps) {
  return (
    <Box display="flex" alignItems="center" gap={1} mb={3}>
      {icon ? icon : null}

      <Typography variant="h2" lineHeight={1}>
        {title}
      </Typography>
    </Box>
  );
}
