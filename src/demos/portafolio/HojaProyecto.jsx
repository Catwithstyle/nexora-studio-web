import { useState } from "react";
import { useT } from "../../preferencias/contexto.js";
import { Campo } from "../comunes/Campo.jsx";
import { GrupoOpciones } from "../comunes/GrupoOpciones.jsx";
import ui from "../comunes/ui.module.css";
import { presupuestos, tiposProyecto } from "./datos.js";

export function HojaProyecto({ alEnviar }) {
  const t = useT();
  const [tipo, setTipo] = useState("");
  const [presupuesto, setPresupuesto] = useState("");
  const [nombre, setNombre] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [intento, setIntento] = useState(false);

  const errores = {
    tipo: intento && !tipo ? t("Elige qué necesitas.", "Choose what you need.") : "",
    nombre: intento && !nombre.trim() ? t("Escribe tu nombre.", "Type your name.") : "",
    mensaje: intento && mensaje.trim().length < 10 ? t("Cuéntame un poco más (10 letras o más).", "Tell me a bit more (10 characters or more).") : "",
  };

  function enviar(e) {
    e.preventDefault();
    setIntento(true);
    if (!tipo || !nombre.trim() || mensaje.trim().length < 10) return;
    alEnviar({
      nombre: nombre.trim().split(" ")[0],
      tipo: tiposProyecto.find((x) => x.id === tipo),
      presupuesto: presupuestos.find((x) => x.id === presupuesto),
    });
  }

  return (
    <form onSubmit={enviar} noValidate>
      <GrupoOpciones etiqueta={t("¿Qué necesitas?", "What do you need?")} opciones={tiposProyecto} valor={tipo} alCambiar={setTipo} />
      {errores.tipo && (
        <p className={ui.error} role="alert">
          {errores.tipo}
        </p>
      )}
      <GrupoOpciones etiqueta={t("Presupuesto (opcional)", "Budget (optional)")} opciones={presupuestos} valor={presupuesto} alCambiar={setPresupuesto} />
      <Campo etiqueta={t("Tu nombre", "Your name")} value={nombre} onChange={(e) => setNombre(e.target.value)} autoComplete="name" error={errores.nombre} />
      <Campo
        etiqueta={t("Cuéntame tu idea", "Tell me your idea")}
        como="textarea"
        value={mensaje}
        onChange={(e) => setMensaje(e.target.value)}
        error={errores.mensaje}
      />
      <button type="submit" className={ui.principal}>
        {t("Enviar", "Send")}
      </button>
    </form>
  );
}
