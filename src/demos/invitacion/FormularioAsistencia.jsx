import { useState } from "react";
import { useT } from "../../preferencias/contexto.js";
import { Campo } from "../comunes/Campo.jsx";
import { Contador } from "../comunes/Contador.jsx";
import { Exito } from "../comunes/Exito.jsx";
import { GrupoOpciones } from "../comunes/GrupoOpciones.jsx";
import { Nota } from "../comunes/Nota.jsx";
import ui from "../comunes/ui.module.css";
import { boda } from "./datos.js";
import estilos from "./DemoInvitacion.module.css";

const respuestas = [
  { id: "si", nombre: { es: "Sí, asistiré", en: "Yes, I'll be there" } },
  { id: "no", nombre: { es: "No podré ir", en: "Can't make it" } },
];

export function FormularioAsistencia() {
  const [nombre, setNombre] = useState("");
  const [asistencia, setAsistencia] = useState("");
  const [acompanantes, setAcompanantes] = useState(0);
  const [mensaje, setMensaje] = useState("");
  const [intento, setIntento] = useState(false);
  const [enviado, setEnviado] = useState(null);
  const t = useT();

  const errores = {
    nombre: intento && !nombre.trim() ? t("Escribe tu nombre.", "Type your name.") : "",
    asistencia: intento && !asistencia ? t("Elige una respuesta.", "Choose an answer.") : "",
  };

  function enviar(e) {
    e.preventDefault();
    setIntento(true);
    if (!nombre.trim() || !asistencia) return;
    setEnviado({ nombre: nombre.trim().split(" ")[0], asiste: asistencia === "si", personas: 1 + acompanantes });
  }

  if (enviado) {
    const [novia, novio] = boda.novios;
    return (
      <div className={estilos.tarjeta}>
        <Exito titulo={t(`¡Gracias, ${enviado.nombre}!`, `Thank you, ${enviado.nombre}!`)}>
          <p>
            {enviado.asiste
              ? t(
                  `${novia} y ${novio} ya saben que vienes. Reservamos ${enviado.personas} ${enviado.personas === 1 ? "lugar" : "lugares"}.`,
                  `${novia} and ${novio} know you're coming. We saved ${enviado.personas} ${enviado.personas === 1 ? "seat" : "seats"}.`,
                )
              : t(
                  `${novia} y ${novio} recibieron tu respuesta. Gracias por avisar.`,
                  `${novia} and ${novio} got your answer. Thanks for letting them know.`,
                )}
          </p>
          <Nota>{t("En tu invitación, cada confirmación te llega por WhatsApp.", "On your invitation, every RSVP reaches you on WhatsApp.")}</Nota>
          <button type="button" className={ui.secundario} onClick={() => setEnviado(null)}>
            {t("Cambiar mi respuesta", "Change my answer")}
          </button>
        </Exito>
      </div>
    );
  }

  return (
    <form className={estilos.tarjeta} onSubmit={enviar} noValidate>
      <p className={estilos.limite}>
        {t("Confirma antes del", "Please reply by")} {t(boda.fechaLimite)}.
      </p>
      <Campo
        etiqueta={t("Tu nombre", "Your name")}
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        autoComplete="name"
        error={errores.nombre}
      />
      <GrupoOpciones etiqueta={t("¿Asistirás?", "Will you attend?")} opciones={respuestas} valor={asistencia} alCambiar={setAsistencia} />
      {errores.asistencia && (
        <p className={ui.error} role="alert">
          {errores.asistencia}
        </p>
      )}
      {asistencia === "si" && (
        <div className={estilos.acompanantes}>
          <span>{t("Acompañantes", "Guests")}</span>
          <Contador valor={acompanantes} alCambiar={setAcompanantes} max={3} etiqueta={t("Acompañantes", "Guests")} />
        </div>
      )}
      <Campo
        etiqueta={t("Mensaje para los novios (opcional)", "Message for the couple (optional)")}
        como="textarea"
        value={mensaje}
        onChange={(e) => setMensaje(e.target.value)}
      />
      <button type="submit" className={ui.principal}>
        {t("Enviar confirmación", "Send RSVP")}
      </button>
    </form>
  );
}
