import { alpha } from "@mui/material/styles";

// =================================================================
declare module "@mui/material/styles" {
  interface PaletteColor {
    50: string;
    100: string;
    200: string;
    300: string;
    500: string;
    400: string;
    600: string;
    700: string;
    800: string;
    900: string;
  }

  interface SimplePaletteColorOptions {
    50: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    800: string;
    900: string;
  }

  interface Palette {
    dark: SimplePaletteColorOptions;
  }

  interface PaletteOptions {
    dark: SimplePaletteColorOptions;
  }
}
// =================================================================

export const grey = {
  900: "#2B3445",
  800: "#373F50",
  700: "#4B566B",
  600: "#7D879C",
  500: "#AEB4BE",
  400: "#DAE1E7",
  300: "#E3E9EF",
  200: "#F3F5F9",
  100: "#F6F9FC",
};

export const primary = {
  100: "#FCE9EC",
  200: "#F8C7CF",
  300: "#F07D90",
  400: "#EC6178",
  500: "#D23F57",
  600: "#E63E58",
  700: "#E3364E",
  800: "#DF2E44",
  900: "#D91F33",
  main: "#D23F57",
  light: "#FCE9EC",
  dark: "#E3364E",
};

export const secondary = {
  100: "#e8e8ee",
  200: "#b9bacb",
  300: "#8a8ca8",
  400: "#5b5d85",
  500: "#141850",
  600: "#0F3460",
  700: "#101340",
  800: "#0e1138",
  900: "#0c0e30",
  main: "#0F3460",
  dark: "#0c0e30",
  light: "#141850",
};

export const error = {
  100: "#FFEAEA",
  200: "#FFCBCB",
  300: "#FFA9A9",
  400: "#FF6D6D",
  500: "#FF5353",
  600: "#FF4C4C",
  700: "#FF4242",
  800: "#FF3939",
  900: "#FF2929",
  main: "#E94560",
};

export const success = {
  100: "#E7F9ED",
  200: "#C2F1D1",
  300: "#99E8B3",
  400: "#52D77E",
  500: "#33D067",
  600: "#2ECB5F",
  700: "#27C454",
  800: "#20BE4A",
  900: "#0b7724",
  main: "rgb(51, 208, 103)",
};

export const blue = {
  50: "#f3f5f9",
  100: "#DBF0FE",
  200: "#B8DEFE",
  300: "#94C9FE",
  400: "#7AB6FD",
  500: "#4E97FD",
  600: "#3975D9",
  700: "#2756B6",
  800: "#183C92",
  900: "#0E2979",
  main: "#4E97FD",
  light: "#DBF0FE",
  contrastText: "#FFFFFF",
};

export const warning = {
  50: "#fff8e4",
  100: "#ffedbb",
  200: "#ffe290",
  300: "#ffd767",
  400: "#ffcd4e",
  500: "#fec544",
  600: "#fdb73f",
  700: "#faa63b",
  800: "#f89738",
  900: "#f67a30",
  main: "#fec544",
  dark: "#faa63b",
  light: "#ffd767",
};

export const dark = {
  50: "#e9edf8",
  100: "#cad4e1",
  200: "#abb7c8",
  300: "#8c9ab0",
  400: "#75859d",
  500: "#5e708b",
  600: "#50627a",
  700: "#404f64",
  800: "#313d4e",
  900: "#1F2937",
  main: "#1F2937",
  contrastText: "#e9edf8",
};

export const themeColors = {
  dark,
  grey,
  error,
  warning,
  success,
  secondary,
  info: blue,
  divider: grey[200],
  background: { default: "#f2f2f23b" },
  text: {
    primary: grey[900],
    secondary: grey[700],
    disabled: grey[400],
  },
  action: {
    focus: alpha(grey[700], 0.12),
    hover: alpha(grey[700], 0.04),
    active: alpha(grey[700], 0.54),
    selected: alpha(grey[700], 0.08),
    disabled: alpha(grey[700], 0.26),
    disabledBackground: alpha(grey[700], 0.12),
  },
};
