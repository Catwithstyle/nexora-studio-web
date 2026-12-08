import { useEffect, useRef } from "react";
import { mensajes } from "../../lib/whatsapp.js";
import { useT } from "../../preferencias/contexto.js";
import { Boton } from "../Boton/Boton.jsx";
import { BotonWhatsApp } from "../Boton/BotonWhatsApp.jsx";
import { Telefono } from "../Telefono/Telefono.jsx";
import estilos from "./DialogoDemo.module.css";

// Usa el <dialog> nativo: atrapa el foco y se cierra con Escape sin código extra.
export function DialogoDemo({ demo, alCerrar }) {
  const ref = useRef(null);
  const t = useT();

  useEffect(() => {
    const d = ref.current;
    if (demo && !d.open) d.showModal();
    if (!demo && d.open) d.close();
  }, [demo]);

  const Demo = demo?.Componente;

  return (
    <dialog
      ref={ref}
      className={estilos.dialogo}
      aria-labelledby="titulo-dialogo"
      onClose={alCerrar}
      onClick={(e) => e.target === ref.current && alCerrar()}
    >
      {demo && (
        <div className={estilos.contenido}>
          <div className={estilos.barra}>
            <h2 id="titulo-dialogo">{t(demo.tipo)}</h2>
            <Boton variante="borde" chico onClick={alCerrar}>
              {t("Cerrar", "Close")}
            </Boton>
          </div>
          <Telefono pista etiqueta={`Demo: ${t(demo.tipo)}`}>
            <Demo />
          </Telefono>
          <BotonWhatsApp mensaje={mensajes.demo(demo, t)}>{t("Quiero una así", "I want one like this")}</BotonWhatsApp>
        </div>
      )}
    </dialog>
  );
}
