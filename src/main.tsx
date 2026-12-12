import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

const container = document.getElementById("root");

if (container) {
  try {
    createRoot(container).render(
      <StrictMode>
        <App />
      </StrictMode>
    );
  } catch (error) {
    // Si algo falla al montar, se conserva el contenido estático de index.html
    // para que el CV siga siendo visible y descargable.
    console.error("No se pudo montar la aplicación React:", error);
  }
}
