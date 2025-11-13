import InputBase, { InputBaseProps } from "@mui/material/InputBase";
import { styled } from "@mui/material/styles";

import Search from "@mui/icons-material/Search";

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  height: 44,
  fontSize: 14,
  width: "100%",
  maxWidth: 350,
  fontWeight: 500,
  padding: "0 1rem",
  borderRadius: "8px",
  color: theme.palette.grey[600],
  backgroundColor: theme.palette.grey[50],
  [theme.breakpoints.down("sm")]: { maxWidth: "100%" },
  "::placeholder": { color: theme.palette.text.disabled }
}));

export default function SearchInput(props: InputBaseProps) {
  return (
    <StyledInputBase
      startAdornment={<Search sx={{ fontSize: 19, mr: 1 }} />}
      {...props}
    />
  );
}
