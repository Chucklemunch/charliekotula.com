import { createTheme } from "@mui/material/styles";

// Site-wide look: Fraunces headings, Inter body text, powder-blue background.
export const colors = {
  background: "#E9F1FA", // powder blue
  navy: "#1F3A5F", // headings; echoes the shirt in the headshot
  text: "#1E2A36", // dark slate body text
};

const headingFont = '"Fraunces", Georgia, serif';
const bodyFont = '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif';

const heading = { fontFamily: headingFont, color: colors.navy };

const theme = createTheme({
  palette: {
    background: { default: colors.background, paper: "#FFFFFF" },
    text: { primary: colors.text },
  },
  typography: {
    fontFamily: bodyFont,
    h1: heading,
    h2: heading,
    h3: heading,
    h4: heading,
    h5: heading,
    h6: heading,
  },
  components: {
    // White toolbar so it stands out from the blue page.
    MuiAppBar: {
      styleOverrides: { colorDefault: { backgroundColor: "#FFFFFF" } },
    },
  },
});

export default theme;
