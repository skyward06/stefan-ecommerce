import { type CustomArrowProps } from "react-slick";
import { SxProps, Theme, useTheme } from "@mui/material/styles";
import ArrowBack from "@mui/icons-material/ArrowBack";
import ArrowForward from "@mui/icons-material/ArrowForward";
import { ArrowButton } from "./styles";

interface ArrowProps extends CustomArrowProps {
  sx?: SxProps<Theme>;
}

function NextArrow({ onClick, sx }: ArrowProps) {
  const { direction } = useTheme();

  return (
    <ArrowButton
      right={0}
      onClick={onClick}
      className="slick-arrow next"
      sx={{ ...sx }}
    >
      {direction === "rtl" ? (
        <ArrowBack fontSize="small" color="inherit" />
      ) : (
        <ArrowForward fontSize="small" color="inherit" />
      )}
    </ArrowButton>
  );
}

function PrevArrow({ onClick, sx }: ArrowProps) {
  const { direction } = useTheme();

  return (
    <ArrowButton
      left={0}
      onClick={onClick}
      className="slick-arrow prev"
      sx={{ ...sx }}
    >
      {direction === "rtl" ? (
        <ArrowForward fontSize="small" color="inherit" />
      ) : (
        <ArrowBack fontSize="small" color="inherit" />
      )}
    </ArrowButton>
  );
}

export default function CarouselArrows(sx?: SxProps<Theme>) {
  return {
    nextArrow: <NextArrow sx={sx} />,
    prevArrow: <PrevArrow sx={sx} />,
  };
}
