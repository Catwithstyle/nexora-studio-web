import { usePreferencias } from "../../preferencias/contexto.js";
import { diaCorto, estaOcupada, fechaLarga } from "./agenda.js";
import { horas } from "./datos.js";
import estilos from "./DemoCitas.module.css";

export function PasoHorario({ dias, dia, alDia, hora, alHora }) {
  const indiceDia = dias.findIndex((d) => d.clave === dia);
  const elegido = dias[indiceDia];
  const { t, locale } = usePreferencias();

  return (
    <>
      <p className={estilos.subtitulo}>{t("Día", "Day")}</p>
      <div className={estilos.dias} role="group" aria-label={t("Día de la cita", "Appointment day")}>
        {dias.map((d) => (
          <button
            key={d.clave}
            type="button"
            className={estilos.dia}
            aria-pressed={dia === d.clave}
            aria-label={`${fechaLarga(d.fecha, locale)}${d.cerrado ? t(", cerrado", ", closed") : ""}`}
            disabled={d.cerrado}
            onClick={() => alDia(d.clave)}
          >
            <span>{diaCorto(d.fecha, locale)}</span>
            <strong>{d.fecha.getDate()}</strong>
            <span>{d.cerrado ? t("Cerrado", "Closed") : " "}</span>
          </button>
        ))}
      </div>

      {elegido ? (
        <>
          <p className={estilos.subtitulo}>
            {t(
              `Horas libres el ${fechaLarga(elegido.fecha, locale).toLowerCase()}`,
              `Free times on ${fechaLarga(elegido.fecha, locale)}`,
            )}
          </p>
          <p className={estilos.leyenda}>{t("Las tachadas ya están ocupadas.", "Crossed-out times are taken.")}</p>
          <div className={estilos.horas} role="group" aria-label={t("Hora de la cita", "Appointment time")}>
            {horas.map((h, i) => {
              const ocupada = estaOcupada(indiceDia, i);
              return (
                <button
                  key={h}
                  type="button"
                  className={estilos.hora}
                  aria-pressed={hora === h}
                  aria-label={ocupada ? `${h}, ${t("ocupada", "taken")}` : h}
                  disabled={ocupada}
                  onClick={() => alHora(h)}
                >
                  {h}
                </button>
              );
            })}
          </div>
        </>
      ) : (
        <p className={estilos.suave}>{t("Elige un día para ver las horas libres.", "Pick a day to see free times.")}</p>
      )}
    </>
  );
}
