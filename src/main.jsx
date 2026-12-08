import { MotionConfig } from "motion/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/unbounded";
import "@fontsource-variable/figtree";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/bricolage-grotesque";
import "./styles/global.css";
import App from "./App.jsx";
import { Preferencias } from "./preferencias/Preferencias.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Todas las animaciones de motion respetan "reducir movimiento" del sistema */}
    <MotionConfig reducedMotion="user">
      <Preferencias>
        <App />
      </Preferencias>
    </MotionConfig>
  </StrictMode>,
);
