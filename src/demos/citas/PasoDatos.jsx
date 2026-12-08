import { usePreferencias } from "../../preferencias/contexto.js";
import { Campo } from "../comunes/Campo.jsx";
import { fechaLarga } from "./agenda.js";
import { motivos } from "./datos.js";
import estilos from "./DemoCitas.module.css";

export function PasoDatos({ resumen, datos, alCambiar, errores }) {
  const { t, locale } = usePreferencias();
  const cambiar = (campo) => (e) => alCambiar({ ...datos, [campo]: e.target.value });

  return (
    <>
      <p className={estilos.elegido}>
        <strong>{resumen.doctor.nombre}</strong>
        <br />
        {fechaLarga(resumen.fecha, locale)}, {resumen.hora}
      </p>
      <Campo etiqueta={t("Nombre del paciente", "Patient name")} value={datos.nombre} onChange={cambiar("nombre")} autoComplete="name" error={errores.nombre} />
      <Campo
        etiqueta={t("Teléfono (WhatsApp)", "Phone (WhatsApp)")}
        type="tel"
        inputMode="numeric"
        value={datos.telefono}
        onChange={cambiar("telefono")}
        autoComplete="tel-national"
        error={errores.telefono}
      />
      <Campo etiqueta={t("Motivo", "Reason")} como="select" value={datos.motivo} onChange={cambiar("motivo")}>
        {motivos.map((m) => (
          <option key={m.id} value={m.id}>
            {t(m.nombre)}
          </option>
        ))}
      </Campo>
    </>
  );
}
