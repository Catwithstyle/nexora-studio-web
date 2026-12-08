import { useState } from "react";
import { cordobas } from "../../lib/formato.js";
import { usePreferencias } from "../../preferencias/contexto.js";
import { Campo } from "../comunes/Campo.jsx";
import { GrupoOpciones } from "../comunes/GrupoOpciones.jsx";
import ui from "../comunes/ui.module.css";
import { barberos, estaOcupada, horas, servicios } from "./datos.js";
import estilos from "./DemoPresentacion.module.css";

function proximosDias(desde) {
  return [0, 1, 2].map((i) => new Date(desde.getFullYear(), desde.getMonth(), desde.getDate() + i));
}

// Una hora está libre si no está ocupada y, si es hoy, todavía no pasó.
function estaLibre(indiceDia, indiceHora, ahora) {
  if (estaOcupada(indiceDia, indiceHora)) return false;
  return indiceDia > 0 || Number.parseInt(horas[indiceHora], 10) > ahora.getHours();
}

function primerDiaLibre(ahora) {
  const i = [0, 1, 2].findIndex((d) => horas.some((_, h) => estaLibre(d, h, ahora)));
  return Math.max(i, 0);
}

export function HojaReserva({ servicioInicial, alReservar }) {
  const { t, locale } = usePreferencias();
  const [ahora] = useState(() => new Date());
  const [dias] = useState(() => proximosDias(ahora));
  const [servicio, setServicio] = useState(servicioInicial);
  const [barbero, setBarbero] = useState(barberos[0].id);
  const [dia, setDia] = useState(() => primerDiaLibre(ahora));
  const [hora, setHora] = useState("");
  const [nombre, setNombre] = useState("");
  const [intento, setIntento] = useState(false);

  const nombreDia = (i) =>
    i === 0 ? t("Hoy", "Today") : i === 1 ? t("Mañana", "Tomorrow") : dias[i].toLocaleDateString(locale, { weekday: "long" });

  const opcionesServicio = servicios.map((s) => ({ ...s, detalle: cordobas(s.precio) }));
  const errores = {
    hora: intento && !hora ? t("Elige una hora.", "Pick a time.") : "",
    nombre: intento && !nombre.trim() ? t("Escribe tu nombre.", "Type your name.") : "",
  };

  function reservar(e) {
    e.preventDefault();
    setIntento(true);
    if (!hora || !nombre.trim()) return;
    alReservar({
      servicio: servicios.find((s) => s.id === servicio),
      barbero: barberos.find((b) => b.id === barbero),
      dia: nombreDia(dia),
      hora,
      nombre: nombre.trim(),
    });
  }

  return (
    <form onSubmit={reservar} noValidate>
      <GrupoOpciones etiqueta={t("Servicio", "Service")} opciones={opcionesServicio} valor={servicio} alCambiar={setServicio} columnas={3} />
      <GrupoOpciones etiqueta={t("Barbero", "Barber")} opciones={barberos} valor={barbero} alCambiar={setBarbero} columnas={3} />

      <fieldset className={estilos.grupoDia}>
        <legend>{t("Día", "Day")}</legend>
        <div className={estilos.chips}>
          {dias.map((d, i) => (
            <button
              key={d.toISOString()}
              type="button"
              aria-pressed={dia === i}
              onClick={() => {
                setDia(i);
                setHora("");
              }}
            >
              {nombreDia(i)}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className={estilos.grupoDia}>
        <legend>{t("Hora", "Time")}</legend>
        <div className={estilos.horas}>
          {horas.map((h, i) => {
            const ocupada = !estaLibre(dia, i, ahora);
            return (
              <button
                key={h}
                type="button"
                aria-pressed={hora === h}
                aria-label={ocupada ? `${h}, ${t("no disponible", "unavailable")}` : h}
                disabled={ocupada}
                onClick={() => setHora(h)}
              >
                {h}
              </button>
            );
          })}
        </div>
        {errores.hora && (
          <p className={ui.error} role="alert">
            {errores.hora}
          </p>
        )}
      </fieldset>

      <Campo etiqueta={t("Tu nombre", "Your name")} value={nombre} onChange={(e) => setNombre(e.target.value)} autoComplete="name" error={errores.nombre} />
      <button type="submit" className={ui.principal}>
        {t("Reservar turno", "Book appointment")}
      </button>
    </form>
  );
}
