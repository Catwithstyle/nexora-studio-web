import { useId } from "react";
import { useT } from "../../preferencias/contexto.js";
import { cordobas } from "../../lib/formato.js";
import { doctores, especialidades } from "./datos.js";
import { Foto } from "../comunes/Foto.jsx";
import estilos from "./DemoCitas.module.css";

export function PasoEspecialista({ especialidad, alEspecialidad, doctor, alDoctor }) {
  const grupo = useId();
  const t = useT();
  const lista = doctores.filter((d) => !especialidad || d.especialidad === especialidad);

  return (
    <>
      <p className={estilos.subtitulo}>{t("Especialidad", "Specialty")}</p>
      <div className={estilos.chips}>
        {especialidades.map((e) => (
          <button
            key={e.id}
            type="button"
            aria-pressed={especialidad === e.id}
            onClick={() => alEspecialidad(especialidad === e.id ? "" : e.id)}
          >
            {t(e.nombre)}
          </button>
        ))}
      </div>
      <fieldset className={estilos.medicos}>
        <legend className={estilos.subtitulo}>{t("Especialista", "Doctor")}</legend>
        {lista.map((d) => (
          <label key={d.id} className={estilos.medico} htmlFor={`${grupo}-${d.id}`}>
            <input type="radio" id={`${grupo}-${d.id}`} name={grupo} checked={doctor === d.id} onChange={() => alDoctor(d.id)} />
            <Foto nombre={d.foto} tam="56px" alt="" width="56" height="56" />
            <span className={estilos.medicoInfo}>
              <strong>{d.nombre}</strong>
              <span className={estilos.suave}>
                {t(especialidades.find((e) => e.id === d.especialidad).nombre)} · {t("Consulta", "Visit")} {cordobas(d.precio)}
              </span>
            </span>
          </label>
        ))}
      </fieldset>
    </>
  );
}
