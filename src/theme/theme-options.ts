import { components } from "./components";
import { typography } from "./typography";
import { blue, primary, themeColors } from "./theme-colors";

const THEMES = {
  BLUE: "BLUE",
  DEFAULT: "DEFAULT",
};

const breakpoints = {
  values: {
    xs: 0,
    sm: 600,
    md: 960,
    lg: 1280,
    xl: 1600,
    xxl: 1920,
  },
};

/*
WE CREATED MULTIPLE THEME OPTIONS FOR DIFFERENT SHOP VARIATION.

YOU CAN JUST KEEP [THEMES.DEFAULT] AND REMOVE OTHER THEME OPTIONS.
*/
const THEME_OPTIONS = {
  [THEMES.DEFAULT]: {
    typography,
    breakpoints,
    components,
    palette: { primary: { ...primary }, ...themeColors },
  },
  [THEMES.BLUE]: {
    typography,
    breakpoints,
    components,
    palette: { primary: { ...blue }, ...themeColors },
  },
};

export default function themeOptions(pathname: string) {
  const isDashboard =
    pathname.startsWith("/admin") || pathname.startsWith("/vendor");
  return THEME_OPTIONS[isDashboard ? THEMES.BLUE : THEMES.DEFAULT];
}
