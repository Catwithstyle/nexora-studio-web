import { useEffect, useRef, useState } from "react";
import { useT } from "../../preferencias/contexto.js";
import estilos from "./Telefono.module.css";

// `pista` muestra "Desliza para ver más" sobre la pantalla hasta que la persona
// desliza o usa la rueda dentro del teléfono. Sirve para cualquier demo.
export function Telefono({ children, id, etiqueta, pista = false }) {
  const t = useT();
  const ref = useRef(null);
  const [mostrarPista, setMostrarPista] = useState(pista);

  useEffect(() => {
    const el = ref.current;
    if (!mostrarPista || !el) return;
    const ocultar = () => setMostrarPista(false);
    // El scroll no sube por el árbol: se escucha en fase de captura para ver el de cualquier zona interna.
    el.addEventListener("scroll", ocultar, { capture: true, passive: true });
    el.addEventListener("wheel", ocultar, { passive: true });
    el.addEventListener("touchmove", ocultar, { passive: true });
    return () => {
      el.removeEventListener("scroll", ocultar, { capture: true });
      el.removeEventListener("wheel", ocultar);
      el.removeEventListener("touchmove", ocultar);
    };
  }, [mostrarPista]);

  return (
    <div className={estilos.telefono} ref={ref}>
      <div className={estilos.camara} aria-hidden="true" />
      <div className={estilos.pantalla} id={id} role="region" aria-label={etiqueta} tabIndex={0}>
        {children}
      </div>
      {pista && (
        <span className={`${estilos.pista} ${mostrarPista ? "" : estilos.pistaOculta}`} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="16" height="16">
            <path d="M12 5v13M6 12l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {t("Desliza para ver más", "Scroll to see more")}
        </span>
      )}
    </div>
  );
}
