import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { MoviesProvider } from "./context/Movies/MoviesProvider.tsx";
import { ThemeProvider } from "./context/Theme/ThemeProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MoviesProvider>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </MoviesProvider>
  </StrictMode>
);
