import Box, { BoxProps } from "@mui/material/Box";
import { styled } from "@mui/material/styles";
import ChevronRight from "@mui/icons-material/ChevronRight";

// STYLED COMPONENT
const RootContainer = styled(Box, {
  shouldForwardProp: (prop) => prop !== "open"
})<{ open?: boolean }>(({ open, theme }) => ({
  display: "flex",
  cursor: "pointer",
  alignItems: "center",
  padding: ".5rem 1rem",
  justifyContent: "space-between",
  ".caret": {
    transition: "transform 250ms ease-in-out",
    transform: `rotate(${open ? "90deg" : theme.direction === "rtl" ? "180deg" : "0deg"})`
  }
}));

interface Props extends BoxProps {
  open?: boolean;
  showIcon?: boolean;
}

export default function AccordionHeader({
  open,
  children,
  showIcon = true,
  ...others
}: Props) {
  return (
    <RootContainer open={open} {...others}>
      {children}
      {showIcon && <ChevronRight className="caret" fontSize="small" />}
    </RootContainer>
  );
}
