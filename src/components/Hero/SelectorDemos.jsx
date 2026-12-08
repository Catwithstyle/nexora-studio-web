import { motion } from "motion/react";
import { useT } from "../../preferencias/contexto.js";
import estilos from "./SelectorDemos.module.css";

// Pestañas para elegir el demo del celular. La pestaña activa muestra
// una barra que se llena hasta el siguiente cambio automático.
export function SelectorDemos({ demos, actual, girando, pausado, duracion, alElegir, alAlternar, mostrarPausa, animar }) {
  const t = useT();
  return (
    <motion.div
      className={estilos.selector}
      initial={animar ? { opacity: 0, y: 16 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.9 }}
    >
      <div className={estilos.chips} role="tablist" aria-label={t("Tipo de página", "Type of website")}>
        {demos.map((d, i) => (
          <button
            key={d.id}
            type="button"
            role="tab"
            aria-selected={i === actual}
            aria-controls="pantalla-hero"
            className={estilos.chip}
            onClick={() => alElegir(i)}
          >
            {t(d.corto)}
            {i === actual && girando && (
              <motion.span
                key={`barra-${actual}`}
                className={estilos.progreso}
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: duracion / 1000, ease: "linear" }}
              />
            )}
          </button>
        ))}
      </div>
      {mostrarPausa && (
        <button type="button" className={estilos.pausa} aria-pressed={pausado} onClick={alAlternar}>
          {pausado ? t("Reanudar", "Resume") : t("Pausar", "Pause")}
        </button>
      )}
    </motion.div>
  );
}
