import { createTheme } from "@mui/material";

export const appTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#2f80ed" },
    background: { default: "#d2e3ee", paper: "#ffffff" },
    text: { primary: "#1f2c46", secondary: "#51627d" }
  },
  shape: {
    borderRadius: 12
  }
});
