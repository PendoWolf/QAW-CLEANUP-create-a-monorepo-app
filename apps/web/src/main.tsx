import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@crewdesk/ui/ui.css";
import App from "./App";
import { AuthProvider } from "./auth/AuthContext";
import "./styles.css";

// Boot the Novus by Pendo SDK once, as an anonymous visitor. AuthProvider identifies the signed-in user.
pendo.initialize({
  visitor: {
    id: "",
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
