import "./index.css";
import "./styles/colors.css";

import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import App from "./App";
import AppProvider from "./App/Providers";

const root = document.getElementById("root");
if (!root) throw ReferenceError("Root not found!");

createRoot(root).render(
  <StrictMode>
    <AppProvider>
      <App />
    </AppProvider>
  </StrictMode>
);
