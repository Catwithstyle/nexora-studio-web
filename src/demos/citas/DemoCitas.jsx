import { useState } from "react";
import { usePreferencias } from "../../preferencias/contexto.js";
import { codigo, cordobas } from "../../lib/formato.js";
import comunes from "../comunes/comunes.module.css";
import { EtiquetaDemo } from "../comunes/EtiquetaDemo.jsx";
import { Exito } from "../comunes/Exito.jsx";
import { Nota } from "../comunes/Nota.jsx";
import { useEnfoqueAlCambiar } from "../comunes/useEnfoqueAlCambiar.js";
import ui from "../comunes/ui.module.css";
import { fechaLarga, proximosDias } from "./agenda.js";
import { clinica, doctores, especialidades, motivos, pasos } from "./datos.js";
import { PasoDatos } from "./PasoDatos.jsx";
import { PasoEspecialista } from "./PasoEspecialista.jsx";
import { PasoHorario } from "./PasoHorario.jsx";
import { Foto } from "../comunes/Foto.jsx";
import estilos from "./DemoCitas.module.css";

const datosVacios = { nombre: "", telefono: "", motivo: motivos[0].id };

export function DemoCitas() {
  const [dias] = useState(() => proximosDias(8, new Date()));
  const [paso, setPaso] = useState(0);
  const [especialidad, setEspecialidad] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [dia, setDia] = useState("");
  const [hora, setHora] = useState("");
  const [datos, setDatos] = useState(datosVacios);
  const [intento, setIntento] = useState(false);
  const [cita, setCita] = useState(null);
  const tituloRef = useEnfoqueAlCambiar(paso);
  const { t, locale } = usePreferencias();

  const doctor = doctores.find((d) => d.id === doctorId);
  const fecha = dias.find((d) => d.clave === dia)?.fecha;
  const telefonoValido = /^\d{8}$/.test(datos.telefono.replace(/\s/g, ""));
  const errores = {
    nombre: intento && !datos.nombre.trim() ? t("Escribe el nombre del paciente.", "Type the patient's name.") : "",
    telefono: intento && !telefonoValido ? t("Escribe un número de 8 dígitos.", "Enter an 8-digit number.") : "",
  };
  const puedeSeguir = [!!doctor, !!fecha && !!hora, true][paso];

  function elegirEspecialidad(id) {
    setEspecialidad(id);
    if (doctor && id && doctor.especialidad !== id) setDoctorId("");
  }

  function elegirDia(clave) {
    setDia(clave);
    setHora("");
  }

  function siguiente() {
    if (paso < 2) return setPaso(paso + 1);
    setIntento(true);
    if (!datos.nombre.trim() || !telefonoValido) return;
    setCita({ doctor, fecha, hora, motivo: datos.motivo, nombre: datos.nombre.trim(), codigo: codigo("LL-") });
  }

  function reiniciar() {
    setCita(null);
    setPaso(0);
    setDoctorId("");
    setDia("");
    setHora("");
    setDatos(datosVacios);
    setIntento(false);
  }

  if (cita) {
    return (
      <div className={estilos.raiz}>
        <Exito titulo={t("Cita confirmada", "Appointment confirmed")}>
          <div className={estilos.comprobante}>
            <div className={estilos.comprobanteMedico}>
              <Foto nombre={cita.doctor.foto} tam="48px" alt="" width="48" height="48" />
              <span>
                <strong>{cita.doctor.nombre}</strong>
                <br />
                <span className={estilos.suave}>{t(especialidades.find((e) => e.id === cita.doctor.especialidad).nombre)}</span>
              </span>
            </div>
            <dl>
              <div>
                <dt>{t("Paciente", "Patient")}</dt>
                <dd>{cita.nombre}</dd>
              </div>
              <div>
                <dt>{t("Fecha", "Date")}</dt>
                <dd>{fechaLarga(cita.fecha, locale)}</dd>
              </div>
              <div>
                <dt>{t("Hora", "Time")}</dt>
                <dd>{cita.hora}</dd>
              </div>
              <div>
                <dt>{t("Consulta", "Fee")}</dt>
                <dd>{cordobas(cita.doctor.precio)}</dd>
              </div>
              <div>
                <dt>{t("Código", "Code")}</dt>
                <dd>{cita.codigo}</dd>
              </div>
            </dl>
          </div>
          <Nota>
            {t(
              "En la página real, el paciente recibe un recordatorio por WhatsApp un día antes.",
              "On the real site, the patient gets a WhatsApp reminder the day before.",
            )}
          </Nota>
          <button type="button" className={ui.principal} onClick={reiniciar}>
            {t("Agendar otra cita", "Book another appointment")}
          </button>
        </Exito>
      </div>
    );
  }

  return (
    <div className={estilos.raiz}>
      <div className={estilos.cabeza}>
        <div className={estilos.cabezaFila}>
          <span className={estilos.clinica}>{clinica.nombre}</span>
          <EtiquetaDemo className={estilos.etiqueta} />
        </div>
        <p className={estilos.paso}>
          {t("Paso", "Step")} {paso + 1} {t("de", "of")} {pasos.length}
          <strong ref={tituloRef} tabIndex={-1}>
            {t(pasos[paso])}
          </strong>
        </p>
        <div className={estilos.progreso} aria-hidden="true">
          <span style={{ transform: `scaleX(${(paso + 1) / pasos.length})` }} />
        </div>
      </div>

      <div className={`${comunes.desplazable} ${estilos.cuerpo}`}>
        {paso === 0 && (
          <PasoEspecialista especialidad={especialidad} alEspecialidad={elegirEspecialidad} doctor={doctorId} alDoctor={setDoctorId} />
        )}
        {paso === 1 && <PasoHorario dias={dias} dia={dia} alDia={elegirDia} hora={hora} alHora={setHora} />}
        {paso === 2 && <PasoDatos resumen={{ doctor, fecha, hora }} datos={datos} alCambiar={setDatos} errores={errores} />}
      </div>

      <div className={ui.barraPie}>
        {paso > 0 && (
          <button type="button" className={ui.secundario} onClick={() => setPaso(paso - 1)}>
            {t("Atrás", "Back")}
          </button>
        )}
        <button type="button" className={ui.principal} disabled={!puedeSeguir} onClick={siguiente}>
          {paso < 2 ? t("Continuar", "Continue") : t("Confirmar cita", "Confirm appointment")}
        </button>
      </div>
    </div>
  );
}
