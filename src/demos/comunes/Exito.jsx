import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import estilos from "./ui.module.css";

// Pantalla de "todo salió bien": la marca de verificación se dibuja sola
// y el foco pasa al título para que los lectores de pantalla lo anuncien.
export function Exito({ titulo, children }) {
  const reducir = useReducedMotion();
  const tituloRef = useRef(null);

  useEffect(() => {
    tituloRef.current?.focus({ preventScroll: true });
  }, []);

  const trazo = (retraso) => ({
    initial: { pathLength: reducir ? 1 : 0 },
    animate: { pathLength: 1 },
    transition: { duration: 0.45, delay: retraso, ease: "easeOut" },
  });

  return (
    <motion.div
      className={estilos.exito}
      initial={reducir ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <svg className={estilos.check} viewBox="0 0 52 52" aria-hidden="true">
        <motion.circle cx="26" cy="26" r="23" fill="none" strokeWidth="3" {...trazo(0)} />
        <motion.path
          d="M15 27 l7 7 l15 -16"
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...trazo(0.4)}
        />
      </svg>
      <p ref={tituloRef} className={estilos.exitoTitulo} tabIndex={-1}>
        {titulo}
      </p>
      <div className={estilos.exitoCuerpo}>{children}</div>
    </motion.div>
  );
}
