import Box from "@mui/material/Box";
import { StyledClear, StyledRoot } from "./styles";

interface UploadImageProps {
  imgUrl: string;
  handleFileDelete: () => void;
}

export default function UploadImage({ imgUrl, handleFileDelete }: UploadImageProps) {
  return (
    <StyledRoot>
      <Box width="100%" alt="product" component="img" src={imgUrl} />
      <StyledClear color="error" onClick={handleFileDelete} />
    </StyledRoot>
  );
}
