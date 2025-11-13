import { publicSans } from "lib/font";

export const FONT_SIZE = 14;

const FONT_WEIGHT_500 = 500;
const FONT_WEIGHT_600 = 600;

const LINE_HEIGHT_1 = 1;
const LINE_HEIGHT_1_5 = 1.5;

export const typography = {
  fontSize: FONT_SIZE,
  htmlFontSize: 16,
  fontFamily: publicSans.style.fontFamily,
  body1: { fontSize: FONT_SIZE },
  body2: { fontSize: FONT_SIZE },
  h1: {
    fontSize: 30,
    fontWeight: FONT_WEIGHT_600,
    lineHeight: LINE_HEIGHT_1_5,
  },
  h2: {
    fontSize: 25,
    fontWeight: FONT_WEIGHT_600,
    lineHeight: LINE_HEIGHT_1_5,
  },
  h3: {
    fontSize: 20,
    fontWeight: FONT_WEIGHT_600,
    lineHeight: LINE_HEIGHT_1_5,
  },
  h4: {
    fontSize: 17,
    fontWeight: FONT_WEIGHT_500,
  },
  h5: {
    fontSize: 16,
    fontWeight: FONT_WEIGHT_500,
    lineHeight: LINE_HEIGHT_1,
  },
  h6: {
    fontSize: FONT_SIZE,
    fontWeight: FONT_WEIGHT_500,
  },
};
