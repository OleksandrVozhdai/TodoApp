import { createTheme } from "@mui/material/styles";
import "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    todo: {
      text: string;
      textLight: string;
      textHover: string;
      textDarkHover: string;
      danger: string;
    };
  }

  interface PaletteOptions {
    todo?: {
      text: string;
      textLight: string;
      textHover: string;
      textDarkHover: string;
      danger: string;
    };
  }
}

export const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 430,
      md: 600,
      lg: 900,
      xl: 1080,
    },
  },

  palette: {
    primary: {
      main: "#3D82EB",
      light: "#6EA3F2",
      dark: "#2B5FC7",
      contrastText: "#FFFFFF",
    },

    secondary: {
      main: "#C4C4C4",
    },

    text: {
      primary: "#000000",
      secondary: "#C4C4C4",
    },

    background: {
      default: "#F5F5F5",
      paper: "#FFFFFF",
    },

    todo: {
      text: "#4E4E4E",
      textLight: "#CBCBCB",
      textHover: "#767676",
      textDarkHover: "#2e2e2e",
      danger: "#EB3D3D",
    },
  },
});
