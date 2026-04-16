import { createTheme } from "@mui/material/styles";

const common = {
  typography: {
    fontFamily: "Inter, Roboto, sans-serif",
    h4: { fontWeight: 700 },
    h6: { fontWeight: 600 },
  },
  shape: {
    borderRadius: 16,
  },
};

export const houseThemes = {
  gryffindor: createTheme({
    ...common,
    palette: {
      mode: "dark",
      primary: { main: "#8B0000" },
      secondary: { main: "#D4AF37" },
      background: {
        default: "#0f0a0a",
        paper: "#1b0f0f",
      },
    },
  }),

  slytherin: createTheme({
    ...common,
    palette: {
      mode: "dark",
      primary: { main: "#1E6F43" },
      secondary: { main: "#A7B1AA" },
      background: {
        default: "#08130d",
        paper: "#0f2418",
      },
    },
  }),

  ravenclaw: createTheme({
    ...common,
    palette: {
      mode: "dark",
      primary: { main: "#0A1A3F" },
      secondary: { main: "#946B2D" },
      background: {
        default: "#070c18",
        paper: "#101a33",
      },
    },
  }),

  hufflepuff: createTheme({
    ...common,
    palette: {
      mode: "dark",
      primary: { main: "#F2B705" },
      secondary: { main: "#1C1C1C" },
      background: {
        default: "#141200",
        paper: "#1f1b05",
      },
    },
  }),
};
