import CircularProgress from "@mui/material/CircularProgress";
import { StyledRoot } from "./styles";

export default function UploadLoading() {
  return (
    <StyledRoot>
      <CircularProgress size={25} />
    </StyledRoot>
  );
}
