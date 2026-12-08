import { useT } from "../../preferencias/contexto.js";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import estilos from "./ui.module.css";

// Hoja que sube desde abajo, como en las apps.
// - El demo que la usa debe poner `inert` en su contenido mientras está abierta,
//   así el teclado no se escapa a lo que queda detrás.
// - Escape la cierra sin cerrar también el diálogo de la página que la contiene.
// - Al cerrarse, el foco vuelve al botón que la abrió.
export function Hoja({ abierta, alCerrar, titulo, children }) {
  const t = useT();
  const ref = useRef(null);
  const origen = useRef(null);

  useEffect(() => {
    if (!abierta) return;
    origen.current = document.activeElement;
    ref.current?.focus({ preventScroll: true });
    return () => {
      const anterior = origen.current;
      if (anterior?.isConnected) requestAnimationFrame(() => anterior.focus({ preventScroll: true }));
    };
  }, [abierta]);

  // Si el control enfocado desaparece (por ejemplo, al quitar la última unidad
  // de un producto), el foco cae al documento y Escape dejaría de funcionar.
  // En ese caso el foco vuelve a la hoja.
  function focoPerdido() {
    const activo = document.activeElement;
    return !activo || activo === document.body || activo.tagName === "DIALOG";
  }

  useEffect(() => {
    if (abierta && focoPerdido()) ref.current?.focus({ preventScroll: true });
  });

  function alSalirFoco(e) {
    if (e.relatedTarget) return;
    requestAnimationFrame(() => {
      if (abierta && focoPerdido()) ref.current?.focus({ preventScroll: true });
    });
  }

  function alTeclear(e) {
    if (e.key !== "Escape") return;
    e.preventDefault();
    e.stopPropagation();
    alCerrar();
  }

  return (
    <AnimatePresence>
      {abierta && (
        <>
          <motion.div
            key="velo"
            className={estilos.velo}
            onClick={alCerrar}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            key="hoja"
            ref={ref}
            className={estilos.hoja}
            role="dialog"
            aria-modal="true"
            aria-label={titulo}
            tabIndex={-1}
            onKeyDown={alTeclear}
            onBlur={alSalirFoco}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
          >
            <div className={estilos.hojaCabeza}>
              <p className={estilos.hojaTitulo}>{titulo}</p>
              <button type="button" className={estilos.cerrar} onClick={alCerrar}>
                {t("Cerrar", "Close")}
              </button>
            </div>
            <div className={estilos.hojaCuerpo}>{children}</div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
