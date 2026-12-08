import { useState } from "react";
import { useT } from "../../preferencias/contexto.js";
import comunes from "../comunes/comunes.module.css";
import { Nota } from "../comunes/Nota.jsx";
import ui from "../comunes/ui.module.css";
import { boda, itinerario, vestimenta } from "./datos.js";
import { FormularioAsistencia } from "./FormularioAsistencia.jsx";
import { useCuentaRegresiva } from "./useCuentaRegresiva.js";
import { Foto } from "../comunes/Foto.jsx";
import estilos from "./DemoInvitacion.module.css";

export function VistaInvitacion() {
  const { dias, horas, minutos } = useCuentaRegresiva(boda.fecha);
  const [mapa, setMapa] = useState(false);
  const [novia, novio] = boda.novios;
  const t = useT();

  return (
    <div className={comunes.desplazable}>
      <div className={estilos.portada}>
        <Foto nombre={boda.foto} tam="300px" alt={`${novia} ${t("y", "and")} ${novio}`} width="600" height="800" />
      </div>
      <div className={estilos.encabezado}>
        <p className={estilos.pre}>{t("Nos casamos", "We're getting married")}</p>
        <p className={estilos.nombres}>
          {novia} <span>{t("y", "&")}</span> {novio}
        </p>
        <p className={estilos.fecha}>{t(boda.fechaTexto)}</p>
        <p className={estilos.lugarTexto}>{boda.lugar}</p>
      </div>

      <div className={estilos.cuenta} aria-label={t("Tiempo para la boda", "Time until the wedding")}>
        <div>
          <strong>{dias}</strong>
          {t("días", "days")}
        </div>
        <div>
          <strong>{horas}</strong>
          {t("horas", "hours")}
        </div>
        <div>
          <strong>{minutos}</strong>
          {t("minutos", "minutes")}
        </div>
      </div>

      <section className={estilos.seccion} aria-label={t("Itinerario", "Schedule")}>
        <p className={estilos.seccionTitulo}>{t("El gran día", "The big day")}</p>
        <ul className={estilos.itinerario}>
          {itinerario.map((i) => (
            <li key={i.titulo.es}>
              <span className={estilos.hora}>{t(i.hora)}</span>
              <span>
                <strong>{t(i.titulo)}</strong>
                <br />
                <span className={estilos.lugarTexto}>{i.lugar}</span>
              </span>
            </li>
          ))}
        </ul>
        <button type="button" className={`${ui.secundario} ${estilos.mapa}`} aria-pressed={mapa} onClick={() => setMapa((v) => !v)}>
          {t("Cómo llegar", "Directions")}
        </button>
        {mapa && (
          <Nota>
            {t(
              "En tu invitación, este botón abre Google Maps con la dirección.",
              "On your invitation, this button opens Google Maps with the address.",
            )}
          </Nota>
        )}
      </section>

      <section className={estilos.seccion} aria-label={t("Vestimenta", "Dress code")}>
        <p className={estilos.seccionTitulo}>{t("Vestimenta", "Dress code")}</p>
        <p>{t(vestimenta)}</p>
      </section>

      <section className={estilos.seccion} aria-label={t("Confirmar asistencia", "RSVP")}>
        <p className={estilos.seccionTitulo}>{t("¿Nos acompañas?", "Will you join us?")}</p>
        <FormularioAsistencia />
      </section>
    </div>
  );
}
