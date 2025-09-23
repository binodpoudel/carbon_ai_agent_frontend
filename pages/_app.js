import React from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/index.css"; // Tailwind/global styles

// MUI Theme setup
const theme = createTheme({
  palette: {
    primary: { main: "#219653" },
    background: { default: "#F6FFF6" },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
});

// This file wraps all pages with sidebar/navbar/footer
export default function MyApp({ Component, pageProps }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {/* Fixed sidebar */}
      <Sidebar />
      {/* Main app content pushed right by ml-64 */}
      <div className="ml-64 min-h-screen flex flex-col bg-[#F6FFF6]">
        <Navbar />
        {/* The actual page content */}
        <main className="flex-1 px-8 py-8">
          <Component {...pageProps} />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}