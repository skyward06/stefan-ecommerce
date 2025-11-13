import { PropsWithChildren } from "react";
import SlickCarousel, { Settings } from "react-slick";
import { SxProps, Theme, useTheme } from "@mui/material/styles";

import CarouselDots from "./carousel-dots";
import CarouselArrows from "./carousel-arrows";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import { RootStyle } from "./styles";

interface Props extends PropsWithChildren, Settings {
  dotColor?: string;
  spaceBetween?: number;
  dotStyles?: SxProps<Theme>;
  arrowStyles?: SxProps<Theme>;
}

export default function Carousel({
  dotColor,
  children,
  arrowStyles,
  dots = false,
  arrows = true,
  slidesToShow = 4,
  spaceBetween = 10,
  dotStyles = { mt: 4 },
  ...props
}: Props) {
  const theme = useTheme();

  const settings: Settings = {
    dots,
    arrows,
    slidesToShow,
    rtl: theme.direction === "rtl",
    ...CarouselArrows(arrowStyles),
    ...CarouselDots({ dotColor, sx: dotStyles }),
    ...props,
  };

  return (
    <RootStyle space={spaceBetween}>
      <SlickCarousel {...settings}>{children}</SlickCarousel>
    </RootStyle>
  );
}
