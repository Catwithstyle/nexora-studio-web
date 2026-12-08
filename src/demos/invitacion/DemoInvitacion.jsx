import { useState } from "react";
import { useT } from "../../preferencias/contexto.js";
import { EtiquetaDemo } from "../comunes/EtiquetaDemo.jsx";
import { ClipSaveTheDate } from "./ClipSaveTheDate.jsx";
import { VistaInvitacion } from "./VistaInvitacion.jsx";
import estilos from "./DemoInvitacion.module.css";

const vistas = [
  { id: "video", nombre: { es: "Video", en: "Video" } },
  { id: "invitacion", nombre: { es: "Invitación", en: "Invitation" } },
];

export function DemoInvitacion() {
  const [vista, setVista] = useState(vistas[0].id);
  const t = useT();

  return (
    <div className={estilos.raiz}>
      <div className={estilos.barra}>
        <EtiquetaDemo />
        <div className={estilos.vistas} role="tablist" aria-label={t("Vistas de la invitación", "Invitation views")}>
          {vistas.map((v) => (
            <button key={v.id} type="button" role="tab" aria-selected={vista === v.id} onClick={() => setVista(v.id)}>
              {t(v.nombre)}
            </button>
          ))}
        </div>
      </div>
      <div className={estilos.panel} role="tabpanel" aria-label={t(vistas.find((v) => v.id === vista).nombre)}>
        {vista === "video" ? <ClipSaveTheDate alAbrirInvitacion={() => setVista("invitacion")} /> : <VistaInvitacion />}
      </div>
    </div>
  );
}
